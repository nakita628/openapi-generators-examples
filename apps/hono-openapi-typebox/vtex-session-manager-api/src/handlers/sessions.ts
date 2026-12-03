import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { CreatenewsessionRequestSchema, EditsessionRequestSchema } from '../components'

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

export const sessionsHandler = new Hono()
  .get(
    '/sessions',
    describeRoute({
      deprecated: false,
      description:
        "Items are the keys of the values you wish to get. It follows the format `namespace1.key1,namespace2.key2`. So if you wish to recover the data sent on the previous request, it should be `public.country,public.postalCode`.\n\r\n\r> The sessions API uses the `vtex_session` cookie to store the data required to identify the user and the session. This cookie is stored in the user's browser when the session is created and sent automatically in every request to that domain. You will have to reproduce that in order for it to work outside of a browser environment.\n\r\n\r> If you want to retrieve all keys from Session Manager, you can use the wildcard operator (`*`) in your request (i.e. `?items=*`).",
      operationId: 'GetSession',
      responses: { '200': { description: '', headers: {} } },
      summary: 'Get Session',
      tags: ['Sessions'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ items: Type.String({ examples: ['namespace1.key1,namespace2.key2'] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sessions',
    describeRoute({
      deprecated: false,
      description:
        "The response should contain a session cookie. Further `POST` or `PATCH` requests will edit the existing session rather than creating a new one. All parameters in the body that are not within the public namespace will be ignored. Query string items will automatically be added to the public namespace. Cookies relevant to the session manager execution are also recorded.\n\r\n\r> The sessions API uses the `vtex_session` cookie to store the data required to identify the user and the session. This cookie is stored in the user's browser when the session is created and sent automatically in every request to that domain. You will have to reproduce that in order for it to work outside of a browser environment.",
      operationId: 'Createnewsession',
      responses: { '200': { description: '', headers: {} } },
      summary: 'Create new session',
      tags: ['Sessions'],
    }),
    validator('json', toStandardSchemaV1(CreatenewsessionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/sessions',
    describeRoute({
      deprecated: false,
      description:
        "This works exactly the same as the POST create session, but when the request is sent with a vtex_session cookie, it retrieves the session first and then applies the changes instead of generating a new one.\n\r\n\rAs with the `POST` method, only keys inside the public namespace on the body are considered, and query parameters are automatically added to the public namespace.\n\r\n\r> The sessions API uses the `vtex_session` cookie to store the data required to identify the user and the session. This cookie is stored in the user's browser when the session is created and sent automatically in every request to that domain. You will have to reproduce that in order for it to work outside of a browser environment.",
      operationId: 'Editsession',
      responses: { '200': { description: '', headers: {} } },
      summary: 'Edit session',
      tags: ['Sessions'],
    }),
    validator('json', toStandardSchemaV1(EditsessionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
