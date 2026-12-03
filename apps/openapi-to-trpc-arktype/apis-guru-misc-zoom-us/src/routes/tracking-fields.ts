import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const trackingFieldsRouter = t.router({
  getTrackingFields: t.procedure
    .output(
      type({
        'total_records?': type('number.integer').describe(
          'The number of all records available across pages',
        ),
        'tracking_fields?': type(
          type(type({ 'id?': type('string').describe('ID of Tracking Field') })).and(
            type({
              'field?': type('string').describe('Label/ Name for the tracking field.'),
              'recommended_values?': type('string[]').describe('Array of recommended values'),
              'required?': type('boolean').describe('Tracking Field Required'),
              'visible?': type('boolean').describe('Tracking Field Visible'),
            }).describe('Tracking Field'),
          ),
        )
          .array()
          .describe('Array of Tracking Fields'),
      }).describe('Tracking Field List'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTrackingFields: t.procedure
    .input(
      type({
        'field?': type('string').describe('Label/ Name for the tracking field.'),
        'recommended_values?': type('string[]').describe('Array of recommended values'),
        'required?': type('boolean').describe('Tracking Field Required'),
        'visible?': type('boolean').describe('Tracking Field Visible'),
      }).describe('Tracking Field'),
    )
    .output(
      type(type({ 'id?': type('string').describe('Tracking Field ID') })).and(
        type({
          'field?': type('string').describe('Label/ Name for the tracking field.'),
          'recommended_values?': type('string[]').describe('Array of recommended values'),
          'required?': type('boolean').describe('Tracking Field Required'),
          'visible?': type('boolean').describe('Tracking Field Visible'),
        }).describe('Tracking Field'),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTrackingFieldsFieldId: t.procedure
    .input(type({ fieldId: 'string' }))
    .output(
      type(type({ 'id?': type('string').describe('Tracking Field ID') })).and(
        type({
          'field?': type('string').describe('Label/ Name for the tracking field.'),
          'recommended_values?': type('string[]').describe('Array of recommended values'),
          'required?': type('boolean').describe('Tracking Field Required'),
          'visible?': type('boolean').describe('Tracking Field Visible'),
        }).describe('Tracking Field'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTrackingFieldsFieldId: t.procedure.input(type({ fieldId: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchTrackingFieldsFieldId: t.procedure
    .input(
      type({
        fieldId: 'string',
        'field?': type('string').describe('Label/ Name for the tracking field.'),
        'recommended_values?': type('string[]').describe('Array of recommended values'),
        'required?': type('boolean').describe('Tracking Field Required'),
        'visible?': type('boolean').describe('Tracking Field Visible'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
