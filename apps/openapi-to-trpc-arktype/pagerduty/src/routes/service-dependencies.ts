import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const serviceDependenciesRouter = t.router({
  postServiceDependenciesAssociate: t.procedure
    .input(
      type({
        'relationships?': type(
          type({
            'supporting_service?': type({ 'id?': 'string', 'type?': 'string' }).describe(
              'The reference to the service that supports the dependent service.',
            ),
            'dependent_service?': type({ 'id?': 'string', 'type?': 'string' }).describe(
              'The reference to the service that is dependent on the supporting service.',
            ),
          }),
        )
          .array()
          .describe('List of all service dependencies to be created.'),
      }),
    )
    .output(
      type({
        'relationships?': type(
          type({
            'supporting_service?': type({ 'id?': 'string', 'type?': 'string' }).describe(
              'The reference to the service that supports the technical service.',
            ),
            'dependent_service?': type({ 'id?': 'string', 'type?': 'string' }).describe(
              'The reference to the service that is dependent on the technical service.',
            ),
            'id?': 'string',
            'type?': 'string',
          }),
        )
          .array()
          .describe("List of all the technical service's dependencies"),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServiceDependenciesBusinessServicesId: t.procedure
    .input(type({ id: 'string' }))
    .output(
      type({
        'relationships?': type(
          type({
            'supporting_service?': type({ 'id?': 'string', 'type?': 'string' }).describe(
              'The reference to the service that supports the Business Service.',
            ),
            'dependent_service?': type({ 'id?': 'string', 'type?': 'string' }).describe(
              'The reference to the service that is dependent on the Business Service.',
            ),
            'id?': 'string',
            'type?': 'string',
          }),
        )
          .array()
          .describe("List of all the Business Service's dependencies."),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServiceDependenciesDisassociate: t.procedure
    .input(
      type({
        'relationships?': type(
          type({
            'supporting_service?': type({ 'id?': 'string', 'type?': 'string' }).describe(
              'The reference to the service that supports the dependent service.',
            ),
            'dependent_service?': type({ 'id?': 'string', 'type?': 'string' }).describe(
              'The reference to the service that is dependent on the supporting service.',
            ),
          }),
        )
          .array()
          .describe('List of all service dependencies to be deleted.'),
      }),
    )
    .output(
      type({
        'relationships?': type(
          type({
            'supporting_service?': type({ 'id?': 'string', 'type?': 'string' }).describe(
              'The reference to the service that supports the technical service.',
            ),
            'dependent_service?': type({ 'id?': 'string', 'type?': 'string' }).describe(
              'The reference to the service that is dependent on the technical service.',
            ),
            'id?': 'string',
            'type?': 'string',
          }),
        )
          .array()
          .describe("List of all the technical service's dependencies"),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServiceDependenciesTechnicalServicesId: t.procedure
    .input(type({ id: 'string' }))
    .output(
      type({
        'relationships?': type(
          type({
            'supporting_service?': type({ 'id?': 'string', 'type?': 'string' }).describe(
              'The reference to the service that supports the technical service.',
            ),
            'dependent_service?': type({ 'id?': 'string', 'type?': 'string' }).describe(
              'The reference to the service that is dependent on the technical service.',
            ),
            'id?': 'string',
            'type?': 'string',
          }),
        )
          .array()
          .describe("List of all the technical service's dependencies"),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
