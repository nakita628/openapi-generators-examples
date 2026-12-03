import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CreateExternalLocationSchema,
  ExternalLocationInfoSchema,
  ListExternalLocationsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const externalLocationsRouter = t.router({
  getExternalLocations: t.procedure
    .input(
      type({
        'max_results?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer <= 1000',
        'page_token?': 'string',
        'include_browse?': 'boolean',
      }),
    )
    .output(ListExternalLocationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExternalLocations: t.procedure
    .input(CreateExternalLocationSchema)
    .output(ExternalLocationInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExternalLocationsName: t.procedure
    .input(type({ name: 'string', 'include_browse?': 'boolean' }))
    .output(ExternalLocationInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteExternalLocationsName: t.procedure
    .input(type({ name: 'string', 'force?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchExternalLocationsName: t.procedure
    .input(
      type({
        name: 'string',
        'url?': type('string').describe('Path URL of the external location.'),
        'credential_name?': type('string').describe(
          'Name of the storage credential used with this location. Setting it on an external location whose credential was force-deleted repairs the location.',
        ),
        'comment?': type('string').describe('User-provided free-form text description.'),
        'owner?': type('string').describe(
          'Username of the new owner. The user must already exist.',
        ),
        'new_name?': type('string').describe('New name for the external location.'),
        'force?': type('boolean').describe(
          'Force the url change even if the external location is in use.',
        ),
      }),
    )
    .output(ExternalLocationInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
