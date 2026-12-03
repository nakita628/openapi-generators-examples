import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ClientErrorSchema, CollaborationSchema, CollaborationsSchema } from '../components'

export const collaborationsHandler = new Hono()
  .get(
    '/collaborations',
    describeRoute({
      description: 'Retrieves all pending collaboration invites for this user.',
      operationId: 'get_collaborations',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CollaborationsSchema) } },
          description:
            'Returns a collection of pending collaboration objects.\n\nIf the user has no pending collaborations, the collection\nwill be empty.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'An unexpected client error.',
        },
      },
      summary: 'List pending collaborations',
      tags: ['Collaborations (List)'],
    }),
    validator(
      'query',
      type({
        status: "'pending'",
        'fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'offset?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collaborations',
    describeRoute({
      description:
        "Adds a collaboration for a single user or a single group to a file\nor folder.\n\nCollaborations can be created using email address, user IDs, or a\ngroup IDs.\n\nIf a collaboration is being created with a group, access to\nthis endpoint is dependent on the group's ability to be invited.",
      operationId: 'post_collaborations',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(CollaborationSchema) } },
          description: 'Returns a new collaboration object.',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description:
            'Returns an error when the user does not have the\nright permissions to create the collaboration.\n\n* `forbidden_by_policy`: Creating a\ncollaboration is forbidden due to information\nbarrier restrictions.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Create collaboration',
      tags: ['Collaborations'],
    }),
    validator(
      'query',
      type({
        'fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'notify?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    validator(
      'json',
      type({
        accessible_by: type({
          'id?': type('string').describe(
            'The ID of the user or group.\n\nAlternatively, use `login` to specify a user by email\naddress.',
          ),
          'login?': type('string').describe(
            'The email address of the user to grant access to the item.\n\nAlternatively, use `id` to specify a user by user ID.',
          ),
          type: type("'user' | 'group'").describe('The type of collaborator to invite.'),
        }).describe('The user or group to give access to the item.'),
        'can_view_path?': type('boolean').describe(
          "Determines if the invited users can see the entire parent path to\nthe associated folder. The user will not gain privileges in any\nparent folder and therefore can not see content the user is not\ncollaborated on.\n\nBe aware that this meaningfully increases the time required to load the\ninvitee's **All Files** page. We recommend you limit the number of\ncollaborations with `can_view_path` enabled to 1,000 per user.\n\nOnly owner or co-owners can invite collaborators with a `can_view_path` of\n`true`.\n\n`can_view_path` can only be used for folder collaborations.",
        ),
        'expires_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'Set the expiration date for the collaboration. At this date, the\ncollaboration will be automatically removed from the item.\n\nThis feature will only work if the **Automatically remove invited\ncollaborators: Allow folder owners to extend the expiry date**\nsetting has been enabled in the **Enterprise Settings**\nof the **Admin Console**. When the setting is not enabled,\ncollaborations can not have an expiry date and a value for this\nfield will be result in an error.',
        ),
        item: type({
          id: type('string').describe('The ID of the item that will be granted access to'),
          type: type("'file' | 'folder'").describe(
            'The type of the item that this collaboration will be\ngranted access to',
          ),
        }).describe('The item to attach the comment to.'),
        role: type(
          "'editor' | 'viewer' | 'previewer' | 'uploader' | 'previewer uploader' | 'viewer uploader' | 'co-owner'",
        ).describe('The level of access granted.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collaborations/:collaboration_id',
    describeRoute({
      description: 'Retrieves a single collaboration.',
      operationId: 'get_collaborations_id',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CollaborationSchema) } },
          description: 'Returns a collaboration object.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Get collaboration',
      tags: ['Collaborations'],
    }),
    validator('param', type({ collaboration_id: 'string' })),
    validator(
      'query',
      type({
        'fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/collaborations/:collaboration_id',
    describeRoute({
      description:
        'Updates a collaboration.\nCan be used to change the owner of an item, or to\naccept collaboration invites.',
      operationId: 'put_collaborations_id',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CollaborationSchema) } },
          description: 'Returns an updated collaboration object unless the owner has changed.',
        },
        '204': {
          content: { 'application/json': { schema: resolver(CollaborationSchema) } },
          description:
            'If the role is changed to `owner`, the collaboration is deleted\nand a new collaboration is created. The previous `owner` of\nthe old collaboration will be a `co-owner` on the new collaboration.',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description:
            'Returns an error if the authenticated user does not have the right\npermissions to update the collaboration.\n\nAdditionally, this error may occur when attempting to update the\n`expires_at` field for the collaboration without the **Automatically\nremove invited collaborators: Allow folder owners to extend the expiry\ndate** setting enabled in the admin dashboard of the enterprise.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Update collaboration',
      tags: ['Collaborations'],
    }),
    validator('param', type({ collaboration_id: 'string' })),
    validator(
      'json',
      type({
        'can_view_path?': type('boolean').describe(
          "Determines if the invited users can see the entire parent path to\nthe associated folder. The user will not gain privileges in any\nparent folder and therefore can not see content the user is not\ncollaborated on.\n\nBe aware that this meaningfully increases the time required to load the\ninvitee's **All Files** page. We recommend you limit the number of\ncollaborations with `can_view_path` enabled to 1,000 per user.\n\nOnly owner or co-owners can invite collaborators with a `can_view_path` of\n`true`.\n\n`can_view_path` can only be used for folder collaborations.",
        ),
        'expires_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'Update the expiration date for the collaboration. At this date,\nthe collaboration will be automatically removed from the item.\n\nThis feature will only work if the **Automatically remove invited\ncollaborators: Allow folder owners to extend the expiry date**\nsetting has been enabled in the **Enterprise Settings**\nof the **Admin Console**. When the setting is not enabled,\ncollaborations can not have an expiry date and a value for this\nfield will be result in an error.\n\nAdditionally, a collaboration can only be given an\nexpiration if it was created after the **Automatically remove\ninvited collaborator** setting was enabled.',
        ),
        role: type(
          "'editor' | 'viewer' | 'previewer' | 'uploader' | 'previewer uploader' | 'viewer uploader' | 'co-owner' | 'owner'",
        ).describe('The level of access granted.'),
        'status?': type("'pending' | 'accepted' | 'rejected'").describe(
          '<!--alex ignore reject-->\nSet the status of a `pending` collaboration invitation,\neffectively accepting, or rejecting the invite.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/collaborations/:collaboration_id',
    describeRoute({
      description: 'Deletes a single collaboration.',
      operationId: 'delete_collaborations_id',
      responses: {
        '204': {
          description:
            'A blank response is returned if the collaboration was\nsuccessfully deleted.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Remove collaboration',
      tags: ['Collaborations'],
    }),
    validator('param', type({ collaboration_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
