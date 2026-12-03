import { Elysia, t } from 'elysia'
import {
  CountrySchema,
  CreatenewsessionRequestSchema,
  EditsessionRequestSchema,
  NewValueSchema,
  PostalCodeSchema,
  PublicSchema,
  Public1Schema,
} from '../../components/schemas'
import { SessionsModel } from './model'

export const sessions = new Elysia()
  .model({
    Country: CountrySchema,
    CreatenewsessionRequest: CreatenewsessionRequestSchema,
    EditsessionRequest: EditsessionRequestSchema,
    NewValue: NewValueSchema,
    PostalCode: PostalCodeSchema,
    Public: PublicSchema,
    Public1: Public1Schema,
  })
  .get('/sessions', ({ query }) => { throw new Error('Not implemented') }, {
    query: SessionsModel.GetSessionQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Sessions'],
      summary: 'Get Session',
      description:
        "Items are the keys of the values you wish to get. It follows the format `namespace1.key1,namespace2.key2`. So if you wish to recover the data sent on the previous request, it should be `public.country,public.postalCode`.\n\r\n\r> The sessions API uses the `vtex_session` cookie to store the data required to identify the user and the session. This cookie is stored in the user's browser when the session is created and sent automatically in every request to that domain. You will have to reproduce that in order for it to work outside of a browser environment.\n\r\n\r> If you want to retrieve all keys from Session Manager, you can use the wildcard operator (`*`) in your request (i.e. `?items=*`).",
      operationId: 'GetSession',
    },
  })
  .post('/sessions', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreatenewsessionRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['Sessions'],
      summary: 'Create new session',
      description:
        "The response should contain a session cookie. Further `POST` or `PATCH` requests will edit the existing session rather than creating a new one. All parameters in the body that are not within the public namespace will be ignored. Query string items will automatically be added to the public namespace. Cookies relevant to the session manager execution are also recorded.\n\r\n\r> The sessions API uses the `vtex_session` cookie to store the data required to identify the user and the session. This cookie is stored in the user's browser when the session is created and sent automatically in every request to that domain. You will have to reproduce that in order for it to work outside of a browser environment.",
      operationId: 'Createnewsession',
    },
  })
  .patch('/sessions', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'EditsessionRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['Sessions'],
      summary: 'Edit session',
      description:
        "This works exactly the same as the POST create session, but when the request is sent with a vtex_session cookie, it retrieves the session first and then applies the changes instead of generating a new one.\n\r\n\rAs with the `POST` method, only keys inside the public namespace on the body are considered, and query parameters are automatically added to the public namespace.\n\r\n\r> The sessions API uses the `vtex_session` cookie to store the data required to identify the user and the session. This cookie is stored in the user's browser when the session is created and sent automatically in every request to that domain. You will have to reproduce that in order for it to work outside of a browser environment.",
      operationId: 'Editsession',
    },
  })
