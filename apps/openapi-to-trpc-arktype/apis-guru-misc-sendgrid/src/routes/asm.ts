import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  SuppressionGroupRequestBaseSchema,
  SuppressionGroupSchema,
  SuppressionsRequestSchema,
} from '../components'

const t = initTRPC.create()

export const asmRouter = t.router({
  getAsmGroups: t.procedure
    .input(type({ 'id?': 'number.integer' }))
    .output(type(SuppressionGroupSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAsmGroups: t.procedure
    .input(SuppressionGroupRequestBaseSchema)
    .output(
      type({
        description: type('string').describe('A brief description of the suppression group.'),
        id: type('number.integer').describe('The ID of the suppression group.'),
        is_default: type('boolean').describe('Indicates if this is the default suppression group.'),
        name: type('string').describe('The name of the suppression group.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAsmGroupsGroupId: t.procedure
    .input(type({ group_id: 'string' }))
    .output(
      type(SuppressionGroupRequestBaseSchema).and(
        type({
          id: type('number.integer').describe('The ID of the suppression group.'),
          'last_email_sent_at?': 'string | null',
          'unsubscribes?': type('number.integer').describe(
            'The number of unsubscribes, or suppressions, in this group.',
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAsmGroupsGroupId: t.procedure
    .input(type({ group_id: 'string' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAsmGroupsGroupId: t.procedure
    .input(type({ group_id: 'string', body: SuppressionGroupRequestBaseSchema }))
    .output(SuppressionGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAsmGroupsGroupIdSuppressions: t.procedure
    .input(type({ group_id: 'string' }))
    .output(
      type('string.email[]').describe(
        'The list of email addresses belonging to the given suppression group.',
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAsmGroupsGroupIdSuppressions: t.procedure
    .input(
      type({
        group_id: 'string',
        recipient_emails: type('string.email[]').describe(
          'The array of email addresses to add or find.',
        ),
      }),
    )
    .output(
      type({
        'recipient_emails?': type('string.email[]').describe(
          'The email addresses you added to the unsubscribe group',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAsmGroupsGroupIdSuppressionsSearch: t.procedure
    .input(
      type({
        group_id: 'string',
        recipient_emails: type('string.email[]').describe(
          'The array of email addresses to add or find.',
        ),
      }),
    )
    .output(
      type('string.email[]').describe(
        'The email address from your search that do exist in the suppression group.',
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAsmGroupsGroupIdSuppressionsEmail: t.procedure
    .input(type({ group_id: 'string', email: 'string' }))
    .output(type('unknown | null'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAsmSuppressions: t.procedure
    .output(
      type(
        type({
          created_at: type('number.integer').describe(
            'A UNIX timestamp indicating when the suppression was created.',
          ),
          email: type('string').describe('The email address that was suppressed.'),
          group_id: type('number.integer').describe(
            'The id of the suppression group that this email address belongs to.',
          ),
          group_name: type('string').describe(
            'The name of the suppression group that this email address belongs to.',
          ),
        }),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAsmSuppressionsGlobal: t.procedure
    .input(SuppressionsRequestSchema)
    .output(
      type({
        recipient_emails: type('string.email[]').describe(
          'The email addresses that are globally suppressed',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAsmSuppressionsGlobalEmail: t.procedure
    .input(type({ email: 'string' }))
    .output(
      type({
        recipient_email: type('string.email').describe(
          'The email address that is globally suppressed. This will be an empty object if the email address you included in your call is not globally suppressed.',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAsmSuppressionsGlobalEmail: t.procedure
    .input(type({ email: 'string' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAsmSuppressionsEmail: t.procedure
    .input(type({ email: 'string' }))
    .output(
      type({
        suppressions: type(
          type({
            description: type('string').describe('The description of the suppression group.'),
            id: type('number.integer').describe('The id of the suppression group.'),
            is_default: type('boolean').describe(
              'Indicates if the suppression group  is set as the default.',
            ),
            name: type('string').describe('The name of the suppression group.'),
            suppressed: type('boolean').describe(
              'Indicates if the given email address is suppressed for this group.',
            ),
          }),
        )
          .array()
          .describe('The array of suppression groups.'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
