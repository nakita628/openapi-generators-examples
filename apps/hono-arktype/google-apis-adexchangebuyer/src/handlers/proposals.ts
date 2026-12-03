import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  AddOrderDealsRequestSchema,
  AddOrderNotesRequestSchema,
  CreateOrdersRequestSchema,
  DeleteOrderDealsRequestSchema,
  EditAllOrderDealsRequestSchema,
  ProposalSchema,
} from '../components'

export const proposalsHandler = new Hono()
  .post(
    '/proposals/insert',
    sValidator(
      'query',
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'userIp?': 'string',
      }),
    ),
    sValidator('json', CreateOrdersRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/proposals/search',
    sValidator(
      'query',
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'userIp?': 'string',
        'pqlQuery?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/proposals/:proposalId',
    sValidator('param', type({ proposalId: 'string' })),
    sValidator(
      'query',
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'userIp?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/proposals/:proposalId/deals',
    sValidator('param', type({ proposalId: 'string' })),
    sValidator(
      'query',
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'userIp?': 'string',
        'pqlQuery?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/proposals/:proposalId/deals/delete',
    sValidator('param', type({ proposalId: 'string' })),
    sValidator(
      'query',
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'userIp?': 'string',
      }),
    ),
    sValidator('json', DeleteOrderDealsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/proposals/:proposalId/deals/insert',
    sValidator('param', type({ proposalId: 'string' })),
    sValidator(
      'query',
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'userIp?': 'string',
      }),
    ),
    sValidator('json', AddOrderDealsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/proposals/:proposalId/deals/update',
    sValidator('param', type({ proposalId: 'string' })),
    sValidator(
      'query',
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'userIp?': 'string',
      }),
    ),
    sValidator('json', EditAllOrderDealsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/proposals/:proposalId/notes',
    sValidator('param', type({ proposalId: 'string' })),
    sValidator(
      'query',
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'userIp?': 'string',
        'pqlQuery?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/proposals/:proposalId/notes/insert',
    sValidator('param', type({ proposalId: 'string' })),
    sValidator(
      'query',
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'userIp?': 'string',
      }),
    ),
    sValidator('json', AddOrderNotesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/proposals/:proposalId/setupcomplete',
    sValidator('param', type({ proposalId: 'string' })),
    sValidator(
      'query',
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'userIp?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/proposals/:proposalId/:revisionNumber/:updateAction',
    sValidator(
      'param',
      type({
        proposalId: 'string',
        revisionNumber: 'string',
        updateAction:
          "'accept' | 'cancel' | 'propose' | 'proposeAndAccept' | 'unknownAction' | 'updateNonTerms'",
      }),
    ),
    sValidator(
      'query',
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'userIp?': 'string',
      }),
    ),
    sValidator('json', ProposalSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/proposals/:proposalId/:revisionNumber/:updateAction',
    sValidator(
      'param',
      type({
        proposalId: 'string',
        revisionNumber: 'string',
        updateAction:
          "'accept' | 'cancel' | 'propose' | 'proposeAndAccept' | 'unknownAction' | 'updateNonTerms'",
      }),
    ),
    sValidator(
      'query',
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'userIp?': 'string',
      }),
    ),
    sValidator('json', ProposalSchema),
    (c) => { throw new Error('Not implemented') },
  )
