import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  BulkCredentialRequestSchema,
  MobileOperatorNetworksPreferencesRequestSchema,
  SIMCardRegistrationSchema,
} from '../components'

export const actionsHandler = new Hono()
  .post(
    '/actions/bulk/telephony_credentials',
    tbValidator('json', BulkCredentialRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/actions/bulk/telephony_credentials',
    tbValidator('query', Type.Object({ 'filter[tag]': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/actions/bulk/telephony_credentials',
    tbValidator('query', Type.Object({ 'filter[tag]': Type.String() })),
    tbValidator('json', BulkCredentialRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/actions/network_preferences/sim_cards',
    tbValidator(
      'json',
      Type.Object({
        mobile_operator_networks_preferences: Type.Optional(
          MobileOperatorNetworksPreferencesRequestSchema,
        ),
        sim_card_ids: Type.Optional(
          Type.Array(Type.String({ format: 'uuid' }), {
            examples: [
              ['6b14e151-8493-4fa1-8664-1cc4e6d14158', '6b14e151-8493-4fa1-8664-1cc4e6d14158'],
            ],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/actions/register/sim_cards', tbValidator('json', SIMCardRegistrationSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/actions/:action/telephony_credentials',
    tbValidator(
      'param',
      Type.Object({ action: Type.Union([Type.Literal('activate'), Type.Literal('deactivate')]) }),
    ),
    tbValidator('query', Type.Object({ 'filter[tag]': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
