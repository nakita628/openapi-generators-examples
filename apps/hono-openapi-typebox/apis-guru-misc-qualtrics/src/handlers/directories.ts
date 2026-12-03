import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { CreateContactInMailingListSchema } from '../components'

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

export const directoriesHandler = new Hono().post(
  '/directories/:DirectoryId/mailinglists/:MailingListId/contacts',
  describeRoute({
    description: 'Creates a contact in a given mailing list',
    operationId: 'CreateContactInMailinglist',
    responses: { '200': { description: 'OK - Contact created', headers: {} } },
    summary: 'Create contact in mailing list',
  }),
  validator(
    'param',
    toStandardSchemaV1(Type.Object({ DirectoryId: Type.String(), MailingListId: Type.String() })),
  ),
  validator('json', toStandardSchemaV1(CreateContactInMailingListSchema)),
  (c) => { throw new Error('Not implemented') },
)
