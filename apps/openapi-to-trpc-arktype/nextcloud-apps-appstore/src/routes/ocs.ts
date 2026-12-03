import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { OCSMetaSchema } from '../components'

const t = initTRPC.create()

export const ocsRouter = t.router({
  getOcsV2PhpAppsAppstoreApiV1AppsCategories: t.procedure
    .output(
      type({
        ocs: type({
          meta: OCSMetaSchema,
          data: type(type({ id: 'string', displayName: 'string' })).array(),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsAppstoreApiV1Apps: t.procedure
    .input(type({ 'details?': 'boolean' }))
    .output(
      type({
        ocs: type({
          meta: OCSMetaSchema,
          data: type(
            type({
              id: 'string',
              name: 'string',
              groups: 'string[]',
              internal: 'boolean',
              isCompatible: 'boolean',
              'missingDependencies?': 'string[]',
            }),
          ).array(),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsAppstoreApiV1AppsEnable: t.procedure
    .input(
      type({
        appId: type('string').describe('- The app to enable'),
        'groups?': type('string[]').describe('- The groups to enable the app for'),
        'force?': type('boolean').describe(
          '- Whether to force enable the app even if Nextcloud version requirements are not met',
        ),
      }),
    )
    .output(
      type({ ocs: type({ meta: OCSMetaSchema, data: type({ update_required: 'boolean' }) }) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsAppstoreApiV1AppsDisable: t.procedure
    .input(type({ appId: type('string').describe('- The app to disable') }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: type({}) }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsAppstoreApiV1AppsUninstall: t.procedure
    .input(type({ appId: type('string').describe('- The app to uninstall') }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: type({}) }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsAppstoreApiV1AppsUpdate: t.procedure
    .input(type({ appId: type('string').describe('- The app to update') }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: type({}) }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsAppstoreApiV1BundlesEnable: t.procedure
    .input(type({ bundleId: type('string').describe('- The bundle to enable') }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: type({}) }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
