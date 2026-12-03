import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  BulkCredentialRequestSchema,
  MobileOperatorNetworksPreferencesRequestSchema,
  SIMCardRegistrationSchema,
} from '../components'

export const actionsHandler = new Hono()
  .post(
    '/actions/bulk/telephony_credentials',
    sValidator('json', BulkCredentialRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/actions/bulk/telephony_credentials',
    sValidator('query', z.object({ 'filter[tag]': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/actions/bulk/telephony_credentials',
    sValidator('query', z.object({ 'filter[tag]': z.string() })),
    sValidator('json', BulkCredentialRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/actions/network_preferences/sim_cards',
    sValidator(
      'json',
      z.object({
        mobile_operator_networks_preferences:
          MobileOperatorNetworksPreferencesRequestSchema.exactOptional(),
        sim_card_ids: z
          .array(z.uuid())
          .meta({
            examples: [
              ['6b14e151-8493-4fa1-8664-1cc4e6d14158', '6b14e151-8493-4fa1-8664-1cc4e6d14158'],
            ],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/actions/register/sim_cards', sValidator('json', SIMCardRegistrationSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/actions/:action/telephony_credentials',
    sValidator('param', z.object({ action: z.enum(['activate', 'deactivate']) })),
    sValidator('query', z.object({ 'filter[tag]': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
