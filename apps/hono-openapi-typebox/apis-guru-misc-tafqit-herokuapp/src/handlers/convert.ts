import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const convertHandler = new Hono().post(
  '/convert',
  describeRoute({
    description:
      'Convert the number into its Arabic text representation\nحول العدد إلى ما يقابله كتابة',
    externalDocs: { description: '', url: '' },
    operationId: 'convert',
    responses: {
      '200': { description: 'number converted to text successfully, تمت عملية التفقيط بنجاح' },
    },
  }),
  validator(
    'form',
    toStandardSchemaV1(
      Type.Object({
        hundreds_form: Type.Optional(
          Type.String({
            description:
              'Some use مائة others use مئة , both works in Arabic. If left empty the default is مائة ',
            examples: ['مائة'],
          }),
        ),
        the_number: Type.Optional(
          Type.String({
            description: 'Put the number here. Decimal is supported by most units.',
            examples: ['2519.50'],
          }),
        ),
        unit: Type.Optional(
          Type.String({
            description:
              'The counted subject, be it a currency like درهم إماراتي  or a size unit like متر مربع\nIf the unit does not appear in the text result, it may not be supported. Please contact us to add it.',
            examples: [' ريال سعودي'],
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
