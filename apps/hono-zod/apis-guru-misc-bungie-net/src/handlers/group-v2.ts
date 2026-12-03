import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const groupV2Handler = new Hono()
  .get('/GroupV2/GetAvailableAvatars/', (c) => { throw new Error('Not implemented') })
  .get('/GroupV2/GetAvailableThemes/', (c) => { throw new Error('Not implemented') })
  .get(
    '/GroupV2/GetUserClanInviteSetting/:mType/',
    sValidator(
      'param',
      z.object({
        mType: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/GroupV2/Name/:groupName/:groupType/',
    sValidator(
      'param',
      z.object({
        groupName: z.string(),
        groupType: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/GroupV2/NameV2/', (c) => { throw new Error('Not implemented') })
  .post(
    '/GroupV2/Recommended/:groupType/:createDateRange/',
    sValidator(
      'param',
      z.object({
        createDateRange: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        groupType: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/GroupV2/Recover/:membershipType/:membershipId/:groupType/',
    sValidator(
      'param',
      z.object({
        groupType: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        membershipId: z.coerce.bigint().pipe(z.int64()),
        membershipType: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/GroupV2/Search/', (c) => { throw new Error('Not implemented') })
  .get(
    '/GroupV2/User/Potential/:membershipType/:membershipId/:filter/:groupType/',
    sValidator(
      'param',
      z.object({
        filter: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        groupType: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        membershipId: z.coerce.bigint().pipe(z.int64()),
        membershipType: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/GroupV2/User/:membershipType/:membershipId/:filter/:groupType/',
    sValidator(
      'param',
      z.object({
        filter: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        groupType: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        membershipId: z.coerce.bigint().pipe(z.int64()),
        membershipType: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/GroupV2/:groupId/',
    sValidator('param', z.object({ groupId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/GroupV2/:groupId/Admin/AbdicateFoundership/:membershipType/:founderIdNew/',
    sValidator(
      'param',
      z.object({
        founderIdNew: z.coerce.bigint().pipe(z.int64()),
        groupId: z.coerce.bigint().pipe(z.int64()),
        membershipType: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/GroupV2/:groupId/AdminsAndFounder/',
    sValidator('param', z.object({ groupId: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'query',
      z.object({
        currentpage: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/GroupV2/:groupId/Banned/',
    sValidator('param', z.object({ groupId: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'query',
      z.object({
        currentpage: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/GroupV2/:groupId/Edit/',
    sValidator('param', z.object({ groupId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/GroupV2/:groupId/EditClanBanner/',
    sValidator('param', z.object({ groupId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/GroupV2/:groupId/EditFounderOptions/',
    sValidator('param', z.object({ groupId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/GroupV2/:groupId/Members/',
    sValidator('param', z.object({ groupId: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'query',
      z.object({
        currentpage: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        memberType: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        nameSearch: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/GroupV2/:groupId/Members/Approve/:membershipType/:membershipId/',
    sValidator(
      'param',
      z.object({
        groupId: z.coerce.bigint().pipe(z.int64()),
        membershipId: z.coerce.bigint().pipe(z.int64()),
        membershipType: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/GroupV2/:groupId/Members/ApproveAll/',
    sValidator('param', z.object({ groupId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/GroupV2/:groupId/Members/ApproveList/',
    sValidator('param', z.object({ groupId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/GroupV2/:groupId/Members/DenyAll/',
    sValidator('param', z.object({ groupId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/GroupV2/:groupId/Members/DenyList/',
    sValidator('param', z.object({ groupId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/GroupV2/:groupId/Members/IndividualInvite/:membershipType/:membershipId/',
    sValidator(
      'param',
      z.object({
        groupId: z.coerce.bigint().pipe(z.int64()),
        membershipId: z.coerce.bigint().pipe(z.int64()),
        membershipType: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/GroupV2/:groupId/Members/IndividualInviteCancel/:membershipType/:membershipId/',
    sValidator(
      'param',
      z.object({
        groupId: z.coerce.bigint().pipe(z.int64()),
        membershipId: z.coerce.bigint().pipe(z.int64()),
        membershipType: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/GroupV2/:groupId/Members/InvitedIndividuals/',
    sValidator('param', z.object({ groupId: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'query',
      z.object({
        currentpage: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/GroupV2/:groupId/Members/Pending/',
    sValidator('param', z.object({ groupId: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'query',
      z.object({
        currentpage: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/GroupV2/:groupId/Members/:membershipType/:membershipId/Ban/',
    sValidator(
      'param',
      z.object({
        groupId: z.coerce.bigint().pipe(z.int64()),
        membershipId: z.coerce.bigint().pipe(z.int64()),
        membershipType: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/GroupV2/:groupId/Members/:membershipType/:membershipId/Kick/',
    sValidator(
      'param',
      z.object({
        groupId: z.coerce.bigint().pipe(z.int64()),
        membershipId: z.coerce.bigint().pipe(z.int64()),
        membershipType: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/GroupV2/:groupId/Members/:membershipType/:membershipId/SetMembershipType/:memberType/',
    sValidator(
      'param',
      z.object({
        groupId: z.coerce.bigint().pipe(z.int64()),
        membershipId: z.coerce.bigint().pipe(z.int64()),
        membershipType: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        memberType: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/GroupV2/:groupId/Members/:membershipType/:membershipId/Unban/',
    sValidator(
      'param',
      z.object({
        groupId: z.coerce.bigint().pipe(z.int64()),
        membershipId: z.coerce.bigint().pipe(z.int64()),
        membershipType: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/GroupV2/:groupId/OptionalConversations/',
    sValidator('param', z.object({ groupId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/GroupV2/:groupId/OptionalConversations/Add/',
    sValidator('param', z.object({ groupId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/GroupV2/:groupId/OptionalConversations/Edit/:conversationId/',
    sValidator(
      'param',
      z.object({
        conversationId: z.coerce.bigint().pipe(z.int64()),
        groupId: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
