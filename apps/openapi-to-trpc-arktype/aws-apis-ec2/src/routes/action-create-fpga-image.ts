import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { StringSchema, TagSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateFpgaImageRouter = t.router({
  getActionCreateFpgaImage: t.procedure
    .input(
      type({
        'DryRun?': 'boolean',
        InputStorageLocation: type({
          'Bucket?': type(StringSchema).and(type('unknown').describe('The name of the S3 bucket.')),
          'Key?': type(StringSchema).and(type('unknown').describe('The key.')),
        }).describe('Describes a storage location in Amazon S3.'),
        'LogsStorageLocation?': type({
          'Bucket?': type(StringSchema).and(type('unknown').describe('The name of the S3 bucket.')),
          'Key?': type(StringSchema).and(type('unknown').describe('The key.')),
        }).describe('Describes a storage location in Amazon S3.'),
        'Description?': 'string',
        'Name?': 'string',
        'ClientToken?': 'string',
        'TagSpecification?': type(type(TagSpecificationSchema).and('unknown')).array(),
        Action: "'CreateFpgaImage'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateFpgaImage: t.procedure
    .input(type({ Action: "'CreateFpgaImage'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
