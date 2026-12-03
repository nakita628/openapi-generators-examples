import { t, type UnwrapSchema } from 'elysia'
import { ClientSchema } from '../../components/schemas'

export const ClientsModel = {
  getClientsQuery: t.Object({ expand: t.Optional(t.String()) }),
  getClientsResponse200: t.Object({
    clients: t.Array(ClientSchema),
    total: t.Optional(t.Number({ description: 'total number of results' })),
  }),
  postClientsQuery: t.Object({ expand: t.Optional(t.String()) }),
  postClientsBody: t.Form({
    config: t.Optional(t.String({ description: 'custom config about the client' })),
    generate_keys: t.Optional(
      t.BooleanString({
        description:
          'if True, generate a rsa pair of keys so the client can be used to generate jwt user tokens (default: False)',
      }),
    ),
    name: t.Optional(t.String({ description: 'name of client' })),
    redirect_uris: t.Optional(t.String({ description: 'list of allowed redirect uris' })),
  }),
  getClientsById_clientParams: t.Object({ id_client: t.Integer({ maximum: 9007199254740991 }) }),
  getClientsById_clientQuery: t.Object({ expand: t.Optional(t.String()) }),
  putClientsById_clientParams: t.Object({ id_client: t.Integer({ maximum: 9007199254740991 }) }),
  putClientsById_clientQuery: t.Object({ expand: t.Optional(t.String()) }),
  putClientsById_clientBody: t.Form({
    config: t.Optional(t.String({ description: 'custom config about the client' })),
    description: t.Optional(t.String({ description: 'text to display as a default description' })),
    description_banks: t.Optional(
      t.String({ description: 'text to display as a description for banks' }),
    ),
    description_providers: t.Optional(
      t.String({ description: 'text to display as a description for providers' }),
    ),
    generate_keys: t.Optional(
      t.BooleanString({
        description:
          'set a rsa key pair for the client, which make it possible to generate a jwt user token using this client. No effect if the client already has a set of keys(default: False)',
      }),
    ),
    name: t.Optional(t.String({ description: 'name of client' })),
    primary_color: t.Optional(
      t.String({ description: 'hexadecimal code of the client primary color (e.g F45B9A)' }),
    ),
    pro: t.Optional(
      t.BooleanString({ description: 'Wether the client should display the company manager page' }),
    ),
    redirect_uris: t.Optional(t.String({ description: 'list of allowed redirect uris' })),
    secondary_color: t.Optional(
      t.String({ description: 'hexadecimal code of the client secondary color (e.g F45B9A)' }),
    ),
    secret: t.Optional(t.BooleanString({ description: 'reset the secret' })),
    update_config: t.Optional(
      t.BooleanString({
        description:
          'update the custom information about the client instead of replacing the existing one (default: True)',
      }),
    ),
  }),
  deleteClientsById_clientParams: t.Object({ id_client: t.Integer({ maximum: 9007199254740991 }) }),
  deleteClientsById_clientQuery: t.Object({ expand: t.Optional(t.String()) }),
  postClientsById_clientLogoParams: t.Object({
    id_client: t.Integer({ maximum: 9007199254740991 }),
  }),
  postClientsById_clientLogoQuery: t.Object({ expand: t.Optional(t.String()) }),
  deleteClientsById_clientLogoParams: t.Object({
    id_client: t.Integer({ maximum: 9007199254740991 }),
  }),
  deleteClientsById_clientLogoQuery: t.Object({ expand: t.Optional(t.String()) }),
} as const

export type ClientsModel = {
  [k in keyof typeof ClientsModel]: UnwrapSchema<(typeof ClientsModel)[k]>
}
