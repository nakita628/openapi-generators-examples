import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CreateVolumeRequestContentSchema,
  ListVolumesResponseContentSchema,
  VolumeInfoSchema,
} from '../components'

const t = initTRPC.create()

export const volumesRouter = t.router({
  getVolumes: t.procedure
    .input(
      type({
        catalog_name: 'string',
        schema_name: 'string',
        'max_results?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer <= 10000',
        'page_token?': 'string',
        'include_browse?': 'boolean',
      }),
    )
    .output(ListVolumesResponseContentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVolumes: t.procedure
    .input(CreateVolumeRequestContentSchema)
    .output(VolumeInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVolumesName: t.procedure
    .input(type({ name: 'string', 'include_browse?': 'boolean' }))
    .output(VolumeInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVolumesName: t.procedure
    .input(type({ name: 'string' }))
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchVolumesName: t.procedure
    .input(
      type({
        name: 'string',
        'owner?': type('string').describe(
          'Username of the new owner. The user must already exist.',
        ),
        'comment?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow(
            (data, ctx) => [...data].length <= 65536 || ctx.mustBe('at most 65536 characters'),
          )
          .describe('The comment attached to the volume'),
        'new_name?': type('string').describe('New name for the volume.'),
      }),
    )
    .output(VolumeInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
