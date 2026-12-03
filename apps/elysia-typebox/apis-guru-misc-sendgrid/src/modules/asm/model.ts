import { t, type UnwrapSchema } from 'elysia'
import { SuppressionGroupRequestBaseSchema, SuppressionGroupSchema } from '../../components/schemas'

export const AsmModel = {
  GETAsmGroupsQuery: t.Object({ id: t.Optional(t.Integer({ maximum: 9007199254740991 })) }),
  GETAsmGroupsHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  GETAsmGroupsResponse200: t.Array(SuppressionGroupSchema),
  POSTAsmGroupsHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  POSTAsmGroupsResponse201: t.Object({
    description: t.String({ description: 'A brief description of the suppression group.' }),
    id: t.Integer({ maximum: 9007199254740991, description: 'The ID of the suppression group.' }),
    is_default: t.Boolean({ description: 'Indicates if this is the default suppression group.' }),
    name: t.String({ description: 'The name of the suppression group.' }),
  }),
  GETAsmGroupsGroupIdParams: t.Object({ group_id: t.String() }),
  GETAsmGroupsGroupIdHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  GETAsmGroupsGroupIdResponse200: t.Intersect([
    SuppressionGroupRequestBaseSchema,
    t.Object({
      id: t.Integer({ maximum: 9007199254740991, description: 'The ID of the suppression group.' }),
      last_email_sent_at: t.Optional(t.Union([t.String(), t.Null()])),
      unsubscribes: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description: 'The number of unsubscribes, or suppressions, in this group.',
        }),
      ),
    }),
  ]),
  DELETEAsmGroupsGroupIdParams: t.Object({ group_id: t.String() }),
  DELETEAsmGroupsGroupIdHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  DELETEAsmGroupsGroupIdResponse204: t.Object({}),
  PATCHAsmGroupsGroupIdParams: t.Object({ group_id: t.String() }),
  PATCHAsmGroupsGroupIdHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  PATCHAsmGroupsGroupIdBody: SuppressionGroupRequestBaseSchema,
  GETAsmGroupsGroupIdSuppressionsParams: t.Object({ group_id: t.String() }),
  GETAsmGroupsGroupIdSuppressionsHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  GETAsmGroupsGroupIdSuppressionsResponse200: t.Array(t.String({ format: 'email' }), {
    description: 'The list of email addresses belonging to the given suppression group.',
  }),
  POSTAsmGroupsGroupIdSuppressionsParams: t.Object({ group_id: t.String() }),
  POSTAsmGroupsGroupIdSuppressionsHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  POSTAsmGroupsGroupIdSuppressionsResponse201: t.Object({
    recipient_emails: t.Optional(
      t.Array(t.String({ format: 'email' }), {
        description: 'The email addresses you added to the unsubscribe group',
      }),
    ),
  }),
  POSTAsmGroupsGroupIdSuppressionsSearchParams: t.Object({ group_id: t.String() }),
  POSTAsmGroupsGroupIdSuppressionsSearchHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  POSTAsmGroupsGroupIdSuppressionsSearchResponse200: t.Array(t.String({ format: 'email' }), {
    description: 'The email address from your search that do exist in the suppression group.',
  }),
  DELETEAsmGroupsGroupIdSuppressionsEmailParams: t.Object({
    group_id: t.String(),
    email: t.String(),
  }),
  DELETEAsmGroupsGroupIdSuppressionsEmailHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  DELETEAsmGroupsGroupIdSuppressionsEmailResponse204: t.Unknown(),
  GETAsmSuppressionsHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  GETAsmSuppressionsResponse200: t.Array(
    t.Object({
      created_at: t.Integer({
        maximum: 9007199254740991,
        description: 'A UNIX timestamp indicating when the suppression was created.',
      }),
      email: t.String({ description: 'The email address that was suppressed.' }),
      group_id: t.Integer({
        maximum: 9007199254740991,
        description: 'The id of the suppression group that this email address belongs to.',
      }),
      group_name: t.String({
        description: 'The name of the suppression group that this email address belongs to.',
      }),
    }),
  ),
  POSTAsmSuppressionsGlobalHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  POSTAsmSuppressionsGlobalResponse201: t.Object({
    recipient_emails: t.Array(t.String({ format: 'email' }), {
      description: 'The email addresses that are globally suppressed',
    }),
  }),
  GETAsmSuppressionsGlobalEmailParams: t.Object({ email: t.String() }),
  GETAsmSuppressionsGlobalEmailHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  GETAsmSuppressionsGlobalEmailResponse200: t.Object(
    {
      recipient_email: t.String({
        format: 'email',
        description:
          'The email address that is globally suppressed. This will be an empty object if the email address you included in your call is not globally suppressed.',
      }),
    },
    { title: 'Retrieve a Global Suppression response' },
  ),
  DELETEAsmSuppressionsGlobalEmailParams: t.Object({ email: t.String() }),
  DELETEAsmSuppressionsGlobalEmailHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  DELETEAsmSuppressionsGlobalEmailResponse204: t.Object({}),
  GETAsmSuppressionsEmailParams: t.Object({ email: t.String() }),
  GETAsmSuppressionsEmailHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  GETAsmSuppressionsEmailResponse200: t.Object({
    suppressions: t.Array(
      t.Object({
        description: t.String({ description: 'The description of the suppression group.' }),
        id: t.Integer({
          maximum: 9007199254740991,
          description: 'The id of the suppression group.',
        }),
        is_default: t.Boolean({
          description: 'Indicates if the suppression group  is set as the default.',
        }),
        name: t.String({ description: 'The name of the suppression group.' }),
        suppressed: t.Boolean({
          description: 'Indicates if the given email address is suppressed for this group.',
        }),
      }),
      { description: 'The array of suppression groups.' },
    ),
  }),
} as const

export type AsmModel = { [k in keyof typeof AsmModel]: UnwrapSchema<(typeof AsmModel)[k]> }
