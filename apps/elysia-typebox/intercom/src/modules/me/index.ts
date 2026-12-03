import { Elysia } from 'elysia'
import { AdminWithAppSchema, AppSchema, ErrorSchema } from '../../components/schemas'
import { MeModel } from './model'

export const me = new Elysia()
  .model({ AdminWithApp: AdminWithAppSchema, App: AppSchema, Error: ErrorSchema })
  .get('/me', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: MeModel.identifyAdminHeaders,
    response: { 200: 'AdminWithApp', 401: 'Error', 404: 'Error' },
    detail: {
      tags: ['Admins'],
      summary: 'Identify an admin',
      description:
        'You can view the currently authorised admin along with the embedded app object (a "workspace" in legacy terminology).\n\n> 🚧 Single Sign On\n>\n> If you are building a custom "Log in with Intercom" flow for your site, and you call the `/me` endpoint to identify the logged-in user, you should not accept any sign-ins from users with unverified email addresses as it poses a potential impersonation security risk.\n\nRequires the `read_single_admin` or `read_admins` OAuth scope.\n',
      operationId: 'identifyAdmin',
    },
  })
