import { Elysia, t } from 'elysia'
import {
  CapabilitiesSchema,
  CoreCapabilitySchema,
  GrantsCapabilitySchema,
  PasswordCapabilitySchema,
} from '../../components/schemas'
import { CapabilitiesModel } from './model'

export const capabilities = new Elysia()
  .model({
    Capabilities: CapabilitiesSchema,
    CoreCapability: CoreCapabilitySchema,
    GrantsCapability: GrantsCapabilitySchema,
    PasswordCapability: PasswordCapabilitySchema,
  })
  .get('/capabilities', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Capabilities', 401: t.Void(), 500: t.Void() },
    detail: {
      tags: ['server'],
      summary: 'List implemented capability modules',
      description:
        'The capability modules this server implements. Any valid grant may read it, whatever its scopes.',
      operationId: 'getCapabilities',
      security: [{ bearerAuth: [] }],
    },
  })
