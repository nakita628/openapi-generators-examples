import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { SIMCardOrdersPreviewResponseResponse, UnprocessableEntityResponse } from '../components'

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

export const simCardOrderPreviewHandler = new Hono().post(
  '/sim_card_order_preview',
  describeRoute({
    description: 'Preview SIM card order purchases.',
    operationId: 'SimCardOrdersPreview',
    responses: { '202': SIMCardOrdersPreviewResponseResponse, '422': UnprocessableEntityResponse },
    summary: 'Preview SIM card orders',
    tags: ['SIM Card Orders'],
  }),
  validator(
    'json',
    toStandardSchemaV1(
      Type.Object({
        address_id: Type.String({
          description: 'Uniquely identifies the address for the order.',
          examples: ['1293384261075731499'],
        }),
        quantity: Type.Integer({
          minimum: 1,
          description:
            'The amount of SIM cards that the user would like to purchase in the SIM card order.',
          examples: [21],
        }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
