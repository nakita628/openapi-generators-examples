import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const OCSMetaSchema = z.object({
  status: z.string(),
  statuscode: z.int(),
  message: z.string().exactOptional(),
  totalitems: z.string().exactOptional(),
  itemsperpage: z.string().exactOptional(),
})

export type OCSMeta = z.infer<typeof OCSMetaSchema>

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }

export const postOcsV2PhpAppsUserLdapApiV1ConfigHandler = defineHandler({
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({
    ocs: z.object({ meta: OCSMetaSchema, data: z.object({ configID: z.string() }) }),
  }),
})

export const getOcsV2PhpAppsUserLdapApiV1ConfigConfigIDHandler = defineHandler({
  param: z.object({ configID: z.string().regex(/^.*$/).default('') }),
  query: z.object({ showPassword: z.stringbool().default(false).exactOptional() }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({
    ocs: z.object({ meta: OCSMetaSchema, data: z.record(z.string(), z.object({})) }),
  }),
})

export const putOcsV2PhpAppsUserLdapApiV1ConfigConfigIDHandler = defineHandler({
  param: z.object({ configID: z.string().regex(/^.*$/).default('') }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  json: z.object({
    configData: z.record(z.string(), z.object({})).meta({ description: 'New config' }),
  }),
  response: z.object({
    ocs: z.object({ meta: OCSMetaSchema, data: z.record(z.string(), z.object({})) }),
  }),
})

export const deleteOcsV2PhpAppsUserLdapApiV1ConfigConfigIDHandler = defineHandler({
  param: z.object({ configID: z.string().regex(/^.*$/).default('') }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }),
})

export const postOcsV2PhpAppsUserLdapApiV1ConfigConfigIDTestHandler = defineHandler({
  param: z.object({ configID: z.string().regex(/^.*$/).default('') }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({
    ocs: z.object({
      meta: OCSMetaSchema,
      data: z.object({ success: z.boolean(), message: z.string() }),
    }),
  }),
})

export const postOcsV2PhpAppsUserLdapApiV1ConfigConfigIDCopyHandler = defineHandler({
  param: z.object({ configID: z.string().regex(/^.*$/).default('') }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({
    ocs: z.object({ meta: OCSMetaSchema, data: z.object({ configID: z.string() }) }),
  }),
})

export const postOcsV2PhpAppsUserLdapApiV1WizardConfigIDWizardActionHandler = defineHandler({
  param: z.object({ configID: z.string(), wizardAction: z.string() }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  json: z.object({
    loginName: z
      .string()
      .nullable()
      .default(null)
      .meta({ description: 'Login name to test for testLoginName action' })
      .exactOptional(),
  }),
  response: z.object({
    ocs: z.object({
      meta: OCSMetaSchema,
      data: z.object({
        changes: z.record(
          z.string(),
          z.union([
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
            z.string(),
            z.array(
              z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64()),
            ),
            z.array(z.string()),
          ]),
        ),
        options: z.record(z.string(), z.array(z.string())).exactOptional(),
      }),
    }),
  }),
})

export const postOcsV2PhpAppsUserLdapApiV1WizardClearMappingsHandler = defineHandler({
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  json: z.object({
    subject: z
      .enum(['user', 'group'])
      .meta({ description: 'Whether to clear group or user mappings' }),
  }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }),
})
