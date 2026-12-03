import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  AgentConnectorRequestSchema,
  AgentPSSODeviceRegistrationRequestSchema,
  AgentPSSOUserRegistrationRequestSchema,
  AppleIndependentSecureEnclaveRequestSchema,
  DeviceAccessGroupRequestSchema,
  DeviceFactsRequestSchema,
  DeviceUserBindingRequestSchema,
  EndpointDeviceRequestSchema,
  EnrollRequestSchema,
  EnrollmentTokenRequestSchema,
  FleetConnectorRequestSchema,
  GoogleChromeConnectorRequestSchema,
  MDMConfigRequestSchema,
  MicrosoftIntuneConnectorRequestSchema,
  PatchedAgentConnectorRequestSchema,
  PatchedAppleIndependentSecureEnclaveRequestSchema,
  PatchedDeviceAccessGroupRequestSchema,
  PatchedDeviceUserBindingRequestSchema,
  PatchedEndpointDeviceRequestSchema,
  PatchedEnrollmentTokenRequestSchema,
  PatchedFleetConnectorRequestSchema,
  PatchedGoogleChromeConnectorRequestSchema,
  PatchedMicrosoftIntuneConnectorRequestSchema,
} from '../components'

export const endpointsHandler = new Hono()
  .get(
    '/endpoints/agents/connectors/',
    sValidator(
      'query',
      z.object({
        enabled: z.stringbool().exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/endpoints/agents/connectors/', sValidator('json', AgentConnectorRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/endpoints/agents/connectors/:connector_uuid/',
    sValidator('param', z.object({ connector_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/endpoints/agents/connectors/:connector_uuid/',
    sValidator('param', z.object({ connector_uuid: z.uuid() })),
    sValidator('json', AgentConnectorRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/endpoints/agents/connectors/:connector_uuid/',
    sValidator('param', z.object({ connector_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/endpoints/agents/connectors/:connector_uuid/',
    sValidator('param', z.object({ connector_uuid: z.uuid() })),
    sValidator('json', PatchedAgentConnectorRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/endpoints/agents/connectors/:connector_uuid/mdm_config/',
    sValidator('param', z.object({ connector_uuid: z.uuid() })),
    sValidator('json', MDMConfigRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/endpoints/agents/connectors/:connector_uuid/used_by/',
    sValidator('param', z.object({ connector_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/endpoints/agents/connectors/agent_config/', (c) => { throw new Error('Not implemented') })
  .post(
    '/endpoints/agents/connectors/auth_fed/',
    sValidator('query', z.object({ device: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/endpoints/agents/connectors/auth_ia/',
    sValidator('query', z.object({ login_hint: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/endpoints/agents/connectors/check_in/',
    sValidator('json', DeviceFactsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/endpoints/agents/connectors/enroll/', sValidator('json', EnrollRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/endpoints/agents/enrollment_tokens/',
    sValidator(
      'query',
      z.object({
        connector: z.uuid().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        token_uuid: z.uuid().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/endpoints/agents/enrollment_tokens/',
    sValidator('json', EnrollmentTokenRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/endpoints/agents/enrollment_tokens/:token_uuid/',
    sValidator('param', z.object({ token_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/endpoints/agents/enrollment_tokens/:token_uuid/',
    sValidator('param', z.object({ token_uuid: z.uuid() })),
    sValidator('json', EnrollmentTokenRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/endpoints/agents/enrollment_tokens/:token_uuid/',
    sValidator('param', z.object({ token_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/endpoints/agents/enrollment_tokens/:token_uuid/',
    sValidator('param', z.object({ token_uuid: z.uuid() })),
    sValidator('json', PatchedEnrollmentTokenRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/endpoints/agents/enrollment_tokens/:token_uuid/used_by/',
    sValidator('param', z.object({ token_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/endpoints/agents/enrollment_tokens/:token_uuid/view_key/',
    sValidator('param', z.object({ token_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/endpoints/agents/psso/ise/',
    sValidator(
      'query',
      z.object({
        apple_enclave_key_id: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        user: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/endpoints/agents/psso/ise/',
    sValidator('json', AppleIndependentSecureEnclaveRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/endpoints/agents/psso/ise/:uuid/',
    sValidator('param', z.object({ uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/endpoints/agents/psso/ise/:uuid/',
    sValidator('param', z.object({ uuid: z.uuid() })),
    sValidator('json', AppleIndependentSecureEnclaveRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/endpoints/agents/psso/ise/:uuid/',
    sValidator('param', z.object({ uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/endpoints/agents/psso/ise/:uuid/',
    sValidator('param', z.object({ uuid: z.uuid() })),
    sValidator('json', PatchedAppleIndependentSecureEnclaveRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/endpoints/agents/psso/ise/:uuid/used_by/',
    sValidator('param', z.object({ uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/endpoints/agents/psso/register/device/', (c) => { throw new Error('Not implemented') })
  .post(
    '/endpoints/agents/psso/register/device/',
    sValidator('json', AgentPSSODeviceRegistrationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/endpoints/agents/psso/register/device/', (c) => { throw new Error('Not implemented') })
  .post(
    '/endpoints/agents/psso/register/user/',
    sValidator('json', AgentPSSOUserRegistrationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/endpoints/connectors/',
    sValidator(
      'query',
      z.object({
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/endpoints/connectors/:connector_uuid/',
    sValidator('param', z.object({ connector_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/endpoints/connectors/:connector_uuid/',
    sValidator('param', z.object({ connector_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/endpoints/connectors/:connector_uuid/used_by/',
    sValidator('param', z.object({ connector_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/endpoints/connectors/types/', (c) => { throw new Error('Not implemented') })
  .get(
    '/endpoints/device_access_groups/',
    sValidator(
      'query',
      z.object({
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pbm_uuid: z.uuid().exactOptional(),
        search: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/endpoints/device_access_groups/',
    sValidator('json', DeviceAccessGroupRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/endpoints/device_access_groups/:pbm_uuid/',
    sValidator('param', z.object({ pbm_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/endpoints/device_access_groups/:pbm_uuid/',
    sValidator('param', z.object({ pbm_uuid: z.uuid() })),
    sValidator('json', DeviceAccessGroupRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/endpoints/device_access_groups/:pbm_uuid/',
    sValidator('param', z.object({ pbm_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/endpoints/device_access_groups/:pbm_uuid/',
    sValidator('param', z.object({ pbm_uuid: z.uuid() })),
    sValidator('json', PatchedDeviceAccessGroupRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/endpoints/device_access_groups/:pbm_uuid/used_by/',
    sValidator('param', z.object({ pbm_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/endpoints/device_bindings/',
    sValidator(
      'query',
      z.object({
        enabled: z.stringbool().exactOptional(),
        order: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        policy: z.uuid().exactOptional(),
        policy__isnull: z.stringbool().exactOptional(),
        search: z.string().exactOptional(),
        target: z.uuid().exactOptional(),
        target_in: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .exactOptional(),
        timeout: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/endpoints/device_bindings/',
    sValidator('json', DeviceUserBindingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/endpoints/device_bindings/:policy_binding_uuid/',
    sValidator('param', z.object({ policy_binding_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/endpoints/device_bindings/:policy_binding_uuid/',
    sValidator('param', z.object({ policy_binding_uuid: z.uuid() })),
    sValidator('json', DeviceUserBindingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/endpoints/device_bindings/:policy_binding_uuid/',
    sValidator('param', z.object({ policy_binding_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/endpoints/device_bindings/:policy_binding_uuid/',
    sValidator('param', z.object({ policy_binding_uuid: z.uuid() })),
    sValidator('json', PatchedDeviceUserBindingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/endpoints/device_bindings/:policy_binding_uuid/used_by/',
    sValidator('param', z.object({ policy_binding_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/endpoints/devices/',
    sValidator(
      'query',
      z.object({
        identifier: z.string().exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/endpoints/devices/', sValidator('json', EndpointDeviceRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/endpoints/devices/:device_uuid/',
    sValidator('param', z.object({ device_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/endpoints/devices/:device_uuid/',
    sValidator('param', z.object({ device_uuid: z.uuid() })),
    sValidator('json', EndpointDeviceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/endpoints/devices/:device_uuid/',
    sValidator('param', z.object({ device_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/endpoints/devices/:device_uuid/',
    sValidator('param', z.object({ device_uuid: z.uuid() })),
    sValidator('json', PatchedEndpointDeviceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/endpoints/devices/:device_uuid/used_by/',
    sValidator('param', z.object({ device_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/endpoints/devices/summary/', (c) => { throw new Error('Not implemented') })
  .get(
    '/endpoints/fleet/connectors/',
    sValidator(
      'query',
      z.object({
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/endpoints/fleet/connectors/', sValidator('json', FleetConnectorRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/endpoints/fleet/connectors/:connector_uuid/',
    sValidator('param', z.object({ connector_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/endpoints/fleet/connectors/:connector_uuid/',
    sValidator('param', z.object({ connector_uuid: z.uuid() })),
    sValidator('json', FleetConnectorRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/endpoints/fleet/connectors/:connector_uuid/',
    sValidator('param', z.object({ connector_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/endpoints/fleet/connectors/:connector_uuid/',
    sValidator('param', z.object({ connector_uuid: z.uuid() })),
    sValidator('json', PatchedFleetConnectorRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/endpoints/fleet/connectors/:connector_uuid/used_by/',
    sValidator('param', z.object({ connector_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/endpoints/google_chrome/connectors/',
    sValidator(
      'query',
      z.object({
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/endpoints/google_chrome/connectors/',
    sValidator('json', GoogleChromeConnectorRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/endpoints/google_chrome/connectors/:connector_uuid/',
    sValidator('param', z.object({ connector_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/endpoints/google_chrome/connectors/:connector_uuid/',
    sValidator('param', z.object({ connector_uuid: z.uuid() })),
    sValidator('json', GoogleChromeConnectorRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/endpoints/google_chrome/connectors/:connector_uuid/',
    sValidator('param', z.object({ connector_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/endpoints/google_chrome/connectors/:connector_uuid/',
    sValidator('param', z.object({ connector_uuid: z.uuid() })),
    sValidator('json', PatchedGoogleChromeConnectorRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/endpoints/google_chrome/connectors/:connector_uuid/used_by/',
    sValidator('param', z.object({ connector_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/endpoints/microsoft_intune/connectors/',
    sValidator(
      'query',
      z.object({
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/endpoints/microsoft_intune/connectors/',
    sValidator('json', MicrosoftIntuneConnectorRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/endpoints/microsoft_intune/connectors/:connector_uuid/',
    sValidator('param', z.object({ connector_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/endpoints/microsoft_intune/connectors/:connector_uuid/',
    sValidator('param', z.object({ connector_uuid: z.uuid() })),
    sValidator('json', MicrosoftIntuneConnectorRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/endpoints/microsoft_intune/connectors/:connector_uuid/',
    sValidator('param', z.object({ connector_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/endpoints/microsoft_intune/connectors/:connector_uuid/',
    sValidator('param', z.object({ connector_uuid: z.uuid() })),
    sValidator('json', PatchedMicrosoftIntuneConnectorRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/endpoints/microsoft_intune/connectors/:connector_uuid/used_by/',
    sValidator('param', z.object({ connector_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
