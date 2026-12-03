import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  DummyPolicyRequestSchema,
  EventActionsSchema,
  EventMatcherPolicyRequestSchema,
  ExpressionPolicyRequestSchema,
  GeoIPPolicyRequestSchema,
  PasswordExpiryPolicyRequestSchema,
  PasswordPolicyRequestSchema,
  PatchedDummyPolicyRequestSchema,
  PatchedEventMatcherPolicyRequestSchema,
  PatchedExpressionPolicyRequestSchema,
  PatchedGeoIPPolicyRequestSchema,
  PatchedPasswordExpiryPolicyRequestSchema,
  PatchedPasswordPolicyRequestSchema,
  PatchedPolicyBindingRequestSchema,
  PatchedReputationPolicyRequestSchema,
  PatchedUniquePasswordPolicyRequestSchema,
  PolicyBindingRequestSchema,
  PolicyTestRequestSchema,
  ReputationPolicyRequestSchema,
  UniquePasswordPolicyRequestSchema,
} from '../components'

export const policiesHandler = new Hono()
  .get(
    '/policies/all/',
    sValidator(
      'query',
      z.object({
        bindings__isnull: z.stringbool().exactOptional(),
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
        promptstage__isnull: z.stringbool().exactOptional(),
        search: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/policies/all/:policy_uuid/',
    sValidator('param', z.object({ policy_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/policies/all/:policy_uuid/',
    sValidator('param', z.object({ policy_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/policies/all/:policy_uuid/test/',
    sValidator('param', z.object({ policy_uuid: z.uuid() })),
    sValidator('json', PolicyTestRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/policies/all/:policy_uuid/used_by/',
    sValidator('param', z.object({ policy_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/policies/all/cache_clear/', (c) => { throw new Error('Not implemented') })
  .get('/policies/all/cache_info/', (c) => { throw new Error('Not implemented') })
  .get('/policies/all/types/', (c) => { throw new Error('Not implemented') })
  .get(
    '/policies/bindings/',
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
  .post('/policies/bindings/', sValidator('json', PolicyBindingRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/policies/bindings/:policy_binding_uuid/',
    sValidator('param', z.object({ policy_binding_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/policies/bindings/:policy_binding_uuid/',
    sValidator('param', z.object({ policy_binding_uuid: z.uuid() })),
    sValidator('json', PolicyBindingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/policies/bindings/:policy_binding_uuid/',
    sValidator('param', z.object({ policy_binding_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/policies/bindings/:policy_binding_uuid/',
    sValidator('param', z.object({ policy_binding_uuid: z.uuid() })),
    sValidator('json', PatchedPolicyBindingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/policies/bindings/:policy_binding_uuid/used_by/',
    sValidator('param', z.object({ policy_binding_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/policies/dummy/',
    sValidator(
      'query',
      z.object({
        created: z.iso.datetime({ offset: true }).exactOptional(),
        execution_logging: z.stringbool().exactOptional(),
        last_updated: z.iso.datetime({ offset: true }).exactOptional(),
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
        policy_uuid: z.uuid().exactOptional(),
        result: z.stringbool().exactOptional(),
        search: z.string().exactOptional(),
        wait_max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        wait_min: z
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
  .post('/policies/dummy/', sValidator('json', DummyPolicyRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/policies/dummy/:policy_uuid/',
    sValidator('param', z.object({ policy_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/policies/dummy/:policy_uuid/',
    sValidator('param', z.object({ policy_uuid: z.uuid() })),
    sValidator('json', DummyPolicyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/policies/dummy/:policy_uuid/',
    sValidator('param', z.object({ policy_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/policies/dummy/:policy_uuid/',
    sValidator('param', z.object({ policy_uuid: z.uuid() })),
    sValidator('json', PatchedDummyPolicyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/policies/dummy/:policy_uuid/used_by/',
    sValidator('param', z.object({ policy_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/policies/event_matcher/',
    sValidator(
      'query',
      z.object({
        action: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            EventActionsSchema.nullable().meta({
              description:
                'Match created events with this action type. When left empty, all action types will be matched.\n\n',
            }),
          )
          .exactOptional(),
        app: z.string().exactOptional(),
        client_ip: z.string().exactOptional(),
        created: z.iso.datetime({ offset: true }).exactOptional(),
        execution_logging: z.stringbool().exactOptional(),
        last_updated: z.iso.datetime({ offset: true }).exactOptional(),
        model: z.string().exactOptional(),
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
        policy_uuid: z.uuid().exactOptional(),
        query: z.string().exactOptional(),
        search: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/policies/event_matcher/', sValidator('json', EventMatcherPolicyRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/policies/event_matcher/:policy_uuid/',
    sValidator('param', z.object({ policy_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/policies/event_matcher/:policy_uuid/',
    sValidator('param', z.object({ policy_uuid: z.uuid() })),
    sValidator('json', EventMatcherPolicyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/policies/event_matcher/:policy_uuid/',
    sValidator('param', z.object({ policy_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/policies/event_matcher/:policy_uuid/',
    sValidator('param', z.object({ policy_uuid: z.uuid() })),
    sValidator('json', PatchedEventMatcherPolicyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/policies/event_matcher/:policy_uuid/used_by/',
    sValidator('param', z.object({ policy_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/policies/expression/',
    sValidator(
      'query',
      z.object({
        created: z.iso.datetime({ offset: true }).exactOptional(),
        execution_logging: z.stringbool().exactOptional(),
        expression: z.string().exactOptional(),
        last_updated: z.iso.datetime({ offset: true }).exactOptional(),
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
        policy_uuid: z.uuid().exactOptional(),
        search: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/policies/expression/', sValidator('json', ExpressionPolicyRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/policies/expression/:policy_uuid/',
    sValidator('param', z.object({ policy_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/policies/expression/:policy_uuid/',
    sValidator('param', z.object({ policy_uuid: z.uuid() })),
    sValidator('json', ExpressionPolicyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/policies/expression/:policy_uuid/',
    sValidator('param', z.object({ policy_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/policies/expression/:policy_uuid/',
    sValidator('param', z.object({ policy_uuid: z.uuid() })),
    sValidator('json', PatchedExpressionPolicyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/policies/expression/:policy_uuid/used_by/',
    sValidator('param', z.object({ policy_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/policies/geoip/',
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
  .post('/policies/geoip/', sValidator('json', GeoIPPolicyRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/policies/geoip/:policy_uuid/',
    sValidator('param', z.object({ policy_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/policies/geoip/:policy_uuid/',
    sValidator('param', z.object({ policy_uuid: z.uuid() })),
    sValidator('json', GeoIPPolicyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/policies/geoip/:policy_uuid/',
    sValidator('param', z.object({ policy_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/policies/geoip/:policy_uuid/',
    sValidator('param', z.object({ policy_uuid: z.uuid() })),
    sValidator('json', PatchedGeoIPPolicyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/policies/geoip/:policy_uuid/used_by/',
    sValidator('param', z.object({ policy_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/policies/geoip_iso3166/', (c) => { throw new Error('Not implemented') })
  .get(
    '/policies/password/',
    sValidator(
      'query',
      z.object({
        amount_digits: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        amount_lowercase: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        amount_symbols: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        amount_uppercase: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        check_have_i_been_pwned: z.stringbool().exactOptional(),
        check_static_rules: z.stringbool().exactOptional(),
        check_zxcvbn: z.stringbool().exactOptional(),
        created: z.iso.datetime({ offset: true }).exactOptional(),
        error_message: z.string().exactOptional(),
        execution_logging: z.stringbool().exactOptional(),
        hibp_allowed_count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        last_updated: z.iso.datetime({ offset: true }).exactOptional(),
        length_min: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
        password_field: z.string().exactOptional(),
        policy_uuid: z.uuid().exactOptional(),
        search: z.string().exactOptional(),
        symbol_charset: z.string().exactOptional(),
        zxcvbn_score_threshold: z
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
  .post('/policies/password/', sValidator('json', PasswordPolicyRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/policies/password/:policy_uuid/',
    sValidator('param', z.object({ policy_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/policies/password/:policy_uuid/',
    sValidator('param', z.object({ policy_uuid: z.uuid() })),
    sValidator('json', PasswordPolicyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/policies/password/:policy_uuid/',
    sValidator('param', z.object({ policy_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/policies/password/:policy_uuid/',
    sValidator('param', z.object({ policy_uuid: z.uuid() })),
    sValidator('json', PatchedPasswordPolicyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/policies/password/:policy_uuid/used_by/',
    sValidator('param', z.object({ policy_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/policies/password_expiry/',
    sValidator(
      'query',
      z.object({
        created: z.iso.datetime({ offset: true }).exactOptional(),
        days: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        deny_only: z.stringbool().exactOptional(),
        execution_logging: z.stringbool().exactOptional(),
        last_updated: z.iso.datetime({ offset: true }).exactOptional(),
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
        policy_uuid: z.uuid().exactOptional(),
        search: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/policies/password_expiry/',
    sValidator('json', PasswordExpiryPolicyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/policies/password_expiry/:policy_uuid/',
    sValidator('param', z.object({ policy_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/policies/password_expiry/:policy_uuid/',
    sValidator('param', z.object({ policy_uuid: z.uuid() })),
    sValidator('json', PasswordExpiryPolicyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/policies/password_expiry/:policy_uuid/',
    sValidator('param', z.object({ policy_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/policies/password_expiry/:policy_uuid/',
    sValidator('param', z.object({ policy_uuid: z.uuid() })),
    sValidator('json', PatchedPasswordExpiryPolicyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/policies/password_expiry/:policy_uuid/used_by/',
    sValidator('param', z.object({ policy_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/policies/reputation/',
    sValidator(
      'query',
      z.object({
        check_ip: z.stringbool().exactOptional(),
        check_username: z.stringbool().exactOptional(),
        created: z.iso.datetime({ offset: true }).exactOptional(),
        execution_logging: z.stringbool().exactOptional(),
        last_updated: z.iso.datetime({ offset: true }).exactOptional(),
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
        policy_uuid: z.uuid().exactOptional(),
        search: z.string().exactOptional(),
        threshold: z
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
  .post('/policies/reputation/', sValidator('json', ReputationPolicyRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/policies/reputation/:policy_uuid/',
    sValidator('param', z.object({ policy_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/policies/reputation/:policy_uuid/',
    sValidator('param', z.object({ policy_uuid: z.uuid() })),
    sValidator('json', ReputationPolicyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/policies/reputation/:policy_uuid/',
    sValidator('param', z.object({ policy_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/policies/reputation/:policy_uuid/',
    sValidator('param', z.object({ policy_uuid: z.uuid() })),
    sValidator('json', PatchedReputationPolicyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/policies/reputation/:policy_uuid/used_by/',
    sValidator('param', z.object({ policy_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/policies/reputation/scores/',
    sValidator(
      'query',
      z.object({
        identifier: z.string().exactOptional(),
        identifier_in: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        ip: z.string().exactOptional(),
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
        score: z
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
    '/policies/reputation/scores/:reputation_uuid/',
    sValidator('param', z.object({ reputation_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/policies/reputation/scores/:reputation_uuid/',
    sValidator('param', z.object({ reputation_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/policies/reputation/scores/:reputation_uuid/used_by/',
    sValidator('param', z.object({ reputation_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/policies/unique_password/',
    sValidator(
      'query',
      z.object({
        created: z.iso.datetime({ offset: true }).exactOptional(),
        execution_logging: z.stringbool().exactOptional(),
        last_updated: z.iso.datetime({ offset: true }).exactOptional(),
        name: z.string().exactOptional(),
        num_historical_passwords: z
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
        password_field: z.string().exactOptional(),
        policy_uuid: z.uuid().exactOptional(),
        search: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/policies/unique_password/',
    sValidator('json', UniquePasswordPolicyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/policies/unique_password/:policy_uuid/',
    sValidator('param', z.object({ policy_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/policies/unique_password/:policy_uuid/',
    sValidator('param', z.object({ policy_uuid: z.uuid() })),
    sValidator('json', UniquePasswordPolicyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/policies/unique_password/:policy_uuid/',
    sValidator('param', z.object({ policy_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/policies/unique_password/:policy_uuid/',
    sValidator('param', z.object({ policy_uuid: z.uuid() })),
    sValidator('json', PatchedUniquePasswordPolicyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/policies/unique_password/:policy_uuid/used_by/',
    sValidator('param', z.object({ policy_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
