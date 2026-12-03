import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ipfsRouter = t.router({
  postIpfsAdd: t.procedure
    .output(
      type({
        name: type('string').describe('Name of the file'),
        ipfs_hash: type('string').describe('IPFS hash of the file'),
        size: type('string').describe('IPFS node size in Bytes'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpfsGatewayIPFSPath: t.procedure
    .input(type({ IPFS_path: type('string').describe('Path to the IPFS object') }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIpfsPinAddIPFSPath: t.procedure
    .input(
      type({
        IPFS_path: type('string').describe('Path to the IPFS object'),
        'filecoin?': 'boolean',
      }),
    )
    .output(
      type({
        ipfs_hash: type('string').describe('IPFS hash of the pinned object'),
        state: type("'queued' | 'pinned' | 'unpinned' | 'failed' | 'gc'").describe(
          'State of the pin action',
        ),
        filecoin: type('boolean').describe('Whether filecoin was used to pin the resource.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpfsPinList: t.procedure
    .input(
      type({
        'count?': 'number.integer >= 1 & number.integer <= 100',
        'page?': 'number.integer >= 1 & number.integer <= 21474836',
        'order?': "'asc' | 'desc'",
      }),
    )
    .output(
      type(
        type({
          time_created: type('number.integer').describe(
            'Creation time of the IPFS object on our backends',
          ),
          time_pinned: type('number.integer').describe(
            'Pin time of the IPFS object on our backends',
          ),
          ipfs_hash: type('string').describe('IPFS hash of the pinned object'),
          size: type('string').describe('Size of the object in Bytes'),
          state: type("'queued' | 'pinned' | 'unpinned' | 'failed' | 'gc'").describe(
            'State of the pinned object, which is `queued` when we are retriving object. If this\nis successful the state is changed to `pinned` or `failed` if not. The state `gc` means the\npinned item has been garbage collected due to account being over storage quota or after it has\nbeen moved to `unpinned` state by removing the object pin.\n',
          ),
          filecoin: type('boolean').describe('Whether filecoin was used to pin the resource.'),
        }),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpfsPinListIPFSPath: t.procedure
    .input(type({ IPFS_path: type('string').describe('The path to the IPFS object') }))
    .output(
      type({
        time_created: type('number.integer').describe(
          'Time of the creation of the IPFS object on our backends',
        ),
        time_pinned: type('number.integer').describe(
          'Time of the pin of the IPFS object on our backends',
        ),
        ipfs_hash: type('string').describe('IPFS hash of the pinned object'),
        size: type('string').describe('Size of the object in Bytes'),
        state: type("'queued' | 'pinned' | 'unpinned' | 'failed' | 'gc'").describe(
          'State of the pinned object. We define 5 states: `queued`, `pinned`, `unpinned`, `failed`, `gc`.\nWhen the object is pending retrieval (i.e. after `/ipfs/pin/add/{IPFS_path}`), the state is `queued`.\nIf the object is already successfully retrieved, state is changed to `pinned` or `failed` otherwise.\nWhen object is unpinned (i.e. after `/ipfs/pin/remove/{IPFS_path}`) it is marked for garbage collection.\nState `gc` means that a previously `unpinned` item has been garbage collected due to account being over storage quota.\n',
        ),
        filecoin: type('boolean').describe('Whether filecoin was used to pin the resource.'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIpfsPinRemoveIPFSPath: t.procedure
    .input(type({ IPFS_path: type('string').describe('The path to the IPFS object') }))
    .output(
      type({
        ipfs_hash: type('string').describe('IPFS hash of the pinned object'),
        state: type("'queued' | 'pinned' | 'unpinned' | 'failed' | 'gc'").describe(
          'State of the pin action',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
