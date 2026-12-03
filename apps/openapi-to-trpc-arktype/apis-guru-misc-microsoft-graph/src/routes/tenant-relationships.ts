import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  MicrosoftGraphDelegatedAdminAccessAssignmentCollectionResponseSchema,
  MicrosoftGraphDelegatedAdminAccessAssignmentSchema,
  MicrosoftGraphDelegatedAdminCustomerCollectionResponseSchema,
  MicrosoftGraphDelegatedAdminCustomerSchema,
  MicrosoftGraphDelegatedAdminRelationshipCollectionResponseSchema,
  MicrosoftGraphDelegatedAdminRelationshipOperationCollectionResponseSchema,
  MicrosoftGraphDelegatedAdminRelationshipOperationSchema,
  MicrosoftGraphDelegatedAdminRelationshipRequestCollectionResponseSchema,
  MicrosoftGraphDelegatedAdminRelationshipRequestSchema,
  MicrosoftGraphDelegatedAdminRelationshipSchema,
  MicrosoftGraphDelegatedAdminServiceManagementDetailCollectionResponseSchema,
  MicrosoftGraphDelegatedAdminServiceManagementDetailSchema,
  MicrosoftGraphTenantRelationshipSchema,
} from '../components'

const t = initTRPC.create()

export const tenantRelationshipsRouter = t.router({
  getTenantRelationships: t.procedure
    .input(
      type({
        '$select?': type("'delegatedAdminCustomers' | 'delegatedAdminRelationships'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'delegatedAdminCustomers' | 'delegatedAdminRelationships'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphTenantRelationshipSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTenantRelationships: t.procedure
    .input(MicrosoftGraphTenantRelationshipSchema)
    .output(MicrosoftGraphTenantRelationshipSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenantRelationshipsDelegatedAdminCustomers: t.procedure
    .input(
      type({
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'displayName' | 'displayName desc' | 'tenantId' | 'tenantId desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type("'id' | 'displayName' | 'tenantId' | 'serviceManagementDetails'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'serviceManagementDetails'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphDelegatedAdminCustomerCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTenantRelationshipsDelegatedAdminCustomers: t.procedure
    .input(MicrosoftGraphDelegatedAdminCustomerSchema)
    .output(MicrosoftGraphDelegatedAdminCustomerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenantRelationshipsDelegatedAdminCustomersCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenantRelationshipsDelegatedAdminCustomersDelegatedAdminCustomerId: t.procedure
    .input(
      type({
        'delegatedAdminCustomer-id': 'string',
        '$select?': type("'id' | 'displayName' | 'tenantId' | 'serviceManagementDetails'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'serviceManagementDetails'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphDelegatedAdminCustomerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTenantRelationshipsDelegatedAdminCustomersDelegatedAdminCustomerId: t.procedure
    .input(type({ 'delegatedAdminCustomer-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTenantRelationshipsDelegatedAdminCustomersDelegatedAdminCustomerId: t.procedure
    .input(
      type({
        'delegatedAdminCustomer-id': 'string',
        body: MicrosoftGraphDelegatedAdminCustomerSchema,
      }),
    )
    .output(MicrosoftGraphDelegatedAdminCustomerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenantRelationshipsDelegatedAdminCustomersDelegatedAdminCustomerIdServiceManagementDetails:
    t.procedure
      .input(
        type({
          'delegatedAdminCustomer-id': 'string',
          '$top?': 'number.integer >= 0',
          '$skip?': 'number.integer >= 0',
          '$search?': 'string',
          '$filter?': 'string',
          '$count?': 'boolean',
          '$orderby?': type(
            "'id' | 'id desc' | 'serviceManagementUrl' | 'serviceManagementUrl desc' | 'serviceName' | 'serviceName desc'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$select?': type("'id' | 'serviceManagementUrl' | 'serviceName'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphDelegatedAdminServiceManagementDetailCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postTenantRelationshipsDelegatedAdminCustomersDelegatedAdminCustomerIdServiceManagementDetails:
    t.procedure
      .input(
        type({
          'delegatedAdminCustomer-id': 'string',
          body: MicrosoftGraphDelegatedAdminServiceManagementDetailSchema,
        }),
      )
      .output(MicrosoftGraphDelegatedAdminServiceManagementDetailSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getTenantRelationshipsDelegatedAdminCustomersDelegatedAdminCustomerIdServiceManagementDetailsCount:
    t.procedure
      .input(
        type({ 'delegatedAdminCustomer-id': 'string', '$search?': 'string', '$filter?': 'string' }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getTenantRelationshipsDelegatedAdminCustomersDelegatedAdminCustomerIdServiceManagementDetailsDelegatedAdminServiceManagementDetailId:
    t.procedure
      .input(
        type({
          'delegatedAdminCustomer-id': 'string',
          'delegatedAdminServiceManagementDetail-id': 'string',
          '$select?': type("'id' | 'serviceManagementUrl' | 'serviceName'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphDelegatedAdminServiceManagementDetailSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteTenantRelationshipsDelegatedAdminCustomersDelegatedAdminCustomerIdServiceManagementDetailsDelegatedAdminServiceManagementDetailId:
    t.procedure
      .input(
        type({
          'delegatedAdminCustomer-id': 'string',
          'delegatedAdminServiceManagementDetail-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchTenantRelationshipsDelegatedAdminCustomersDelegatedAdminCustomerIdServiceManagementDetailsDelegatedAdminServiceManagementDetailId:
    t.procedure
      .input(
        type({
          'delegatedAdminCustomer-id': 'string',
          'delegatedAdminServiceManagementDetail-id': 'string',
          body: MicrosoftGraphDelegatedAdminServiceManagementDetailSchema,
        }),
      )
      .output(MicrosoftGraphDelegatedAdminServiceManagementDetailSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getTenantRelationshipsDelegatedAdminRelationships: t.procedure
    .input(
      type({
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          type.enumerated(
            'id',
            'id desc',
            'accessDetails',
            'accessDetails desc',
            'activatedDateTime',
            'activatedDateTime desc',
            'createdDateTime',
            'createdDateTime desc',
            'customer',
            'customer desc',
            'displayName',
            'displayName desc',
            'duration',
            'duration desc',
            'endDateTime',
            'endDateTime desc',
            'lastModifiedDateTime',
            'lastModifiedDateTime desc',
            'status',
            'status desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'accessDetails' | 'activatedDateTime' | 'createdDateTime' | 'customer' | 'displayName' | 'duration' | 'endDateTime' | 'lastModifiedDateTime' | 'status' | 'accessAssignments' | 'operations' | 'requests'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'accessAssignments' | 'operations' | 'requests'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphDelegatedAdminRelationshipCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTenantRelationshipsDelegatedAdminRelationships: t.procedure
    .input(MicrosoftGraphDelegatedAdminRelationshipSchema)
    .output(MicrosoftGraphDelegatedAdminRelationshipSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenantRelationshipsDelegatedAdminRelationshipsCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenantRelationshipsDelegatedAdminRelationshipsDelegatedAdminRelationshipId: t.procedure
    .input(
      type({
        'delegatedAdminRelationship-id': 'string',
        '$select?': type(
          "'id' | 'accessDetails' | 'activatedDateTime' | 'createdDateTime' | 'customer' | 'displayName' | 'duration' | 'endDateTime' | 'lastModifiedDateTime' | 'status' | 'accessAssignments' | 'operations' | 'requests'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'accessAssignments' | 'operations' | 'requests'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphDelegatedAdminRelationshipSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTenantRelationshipsDelegatedAdminRelationshipsDelegatedAdminRelationshipId: t.procedure
    .input(type({ 'delegatedAdminRelationship-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTenantRelationshipsDelegatedAdminRelationshipsDelegatedAdminRelationshipId: t.procedure
    .input(
      type({
        'delegatedAdminRelationship-id': 'string',
        body: MicrosoftGraphDelegatedAdminRelationshipSchema,
      }),
    )
    .output(MicrosoftGraphDelegatedAdminRelationshipSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenantRelationshipsDelegatedAdminRelationshipsDelegatedAdminRelationshipIdAccessAssignments:
    t.procedure
      .input(
        type({
          'delegatedAdminRelationship-id': 'string',
          '$top?': 'number.integer >= 0',
          '$skip?': 'number.integer >= 0',
          '$search?': 'string',
          '$filter?': 'string',
          '$count?': 'boolean',
          '$orderby?': type(
            "'id' | 'id desc' | 'accessContainer' | 'accessContainer desc' | 'accessDetails' | 'accessDetails desc' | 'createdDateTime' | 'createdDateTime desc' | 'lastModifiedDateTime' | 'lastModifiedDateTime desc' | 'status' | 'status desc'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$select?': type(
            "'id' | 'accessContainer' | 'accessDetails' | 'createdDateTime' | 'lastModifiedDateTime' | 'status'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphDelegatedAdminAccessAssignmentCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postTenantRelationshipsDelegatedAdminRelationshipsDelegatedAdminRelationshipIdAccessAssignments:
    t.procedure
      .input(
        type({
          'delegatedAdminRelationship-id': 'string',
          body: MicrosoftGraphDelegatedAdminAccessAssignmentSchema,
        }),
      )
      .output(MicrosoftGraphDelegatedAdminAccessAssignmentSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getTenantRelationshipsDelegatedAdminRelationshipsDelegatedAdminRelationshipIdAccessAssignmentsCount:
    t.procedure
      .input(
        type({
          'delegatedAdminRelationship-id': 'string',
          '$search?': 'string',
          '$filter?': 'string',
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getTenantRelationshipsDelegatedAdminRelationshipsDelegatedAdminRelationshipIdAccessAssignmentsDelegatedAdminAccessAssignmentId:
    t.procedure
      .input(
        type({
          'delegatedAdminRelationship-id': 'string',
          'delegatedAdminAccessAssignment-id': 'string',
          '$select?': type(
            "'id' | 'accessContainer' | 'accessDetails' | 'createdDateTime' | 'lastModifiedDateTime' | 'status'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphDelegatedAdminAccessAssignmentSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteTenantRelationshipsDelegatedAdminRelationshipsDelegatedAdminRelationshipIdAccessAssignmentsDelegatedAdminAccessAssignmentId:
    t.procedure
      .input(
        type({
          'delegatedAdminRelationship-id': 'string',
          'delegatedAdminAccessAssignment-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchTenantRelationshipsDelegatedAdminRelationshipsDelegatedAdminRelationshipIdAccessAssignmentsDelegatedAdminAccessAssignmentId:
    t.procedure
      .input(
        type({
          'delegatedAdminRelationship-id': 'string',
          'delegatedAdminAccessAssignment-id': 'string',
          body: MicrosoftGraphDelegatedAdminAccessAssignmentSchema,
        }),
      )
      .output(MicrosoftGraphDelegatedAdminAccessAssignmentSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getTenantRelationshipsDelegatedAdminRelationshipsDelegatedAdminRelationshipIdOperations:
    t.procedure
      .input(
        type({
          'delegatedAdminRelationship-id': 'string',
          '$top?': 'number.integer >= 0',
          '$skip?': 'number.integer >= 0',
          '$search?': 'string',
          '$filter?': 'string',
          '$count?': 'boolean',
          '$orderby?': type(
            "'id' | 'id desc' | 'createdDateTime' | 'createdDateTime desc' | 'data' | 'data desc' | 'lastModifiedDateTime' | 'lastModifiedDateTime desc' | 'operationType' | 'operationType desc' | 'status' | 'status desc'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$select?': type(
            "'id' | 'createdDateTime' | 'data' | 'lastModifiedDateTime' | 'operationType' | 'status'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphDelegatedAdminRelationshipOperationCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postTenantRelationshipsDelegatedAdminRelationshipsDelegatedAdminRelationshipIdOperations:
    t.procedure
      .input(
        type({
          'delegatedAdminRelationship-id': 'string',
          body: MicrosoftGraphDelegatedAdminRelationshipOperationSchema,
        }),
      )
      .output(MicrosoftGraphDelegatedAdminRelationshipOperationSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getTenantRelationshipsDelegatedAdminRelationshipsDelegatedAdminRelationshipIdOperationsCount:
    t.procedure
      .input(
        type({
          'delegatedAdminRelationship-id': 'string',
          '$search?': 'string',
          '$filter?': 'string',
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getTenantRelationshipsDelegatedAdminRelationshipsDelegatedAdminRelationshipIdOperationsDelegatedAdminRelationshipOperationId:
    t.procedure
      .input(
        type({
          'delegatedAdminRelationship-id': 'string',
          'delegatedAdminRelationshipOperation-id': 'string',
          '$select?': type(
            "'id' | 'createdDateTime' | 'data' | 'lastModifiedDateTime' | 'operationType' | 'status'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphDelegatedAdminRelationshipOperationSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteTenantRelationshipsDelegatedAdminRelationshipsDelegatedAdminRelationshipIdOperationsDelegatedAdminRelationshipOperationId:
    t.procedure
      .input(
        type({
          'delegatedAdminRelationship-id': 'string',
          'delegatedAdminRelationshipOperation-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchTenantRelationshipsDelegatedAdminRelationshipsDelegatedAdminRelationshipIdOperationsDelegatedAdminRelationshipOperationId:
    t.procedure
      .input(
        type({
          'delegatedAdminRelationship-id': 'string',
          'delegatedAdminRelationshipOperation-id': 'string',
          body: MicrosoftGraphDelegatedAdminRelationshipOperationSchema,
        }),
      )
      .output(MicrosoftGraphDelegatedAdminRelationshipOperationSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getTenantRelationshipsDelegatedAdminRelationshipsDelegatedAdminRelationshipIdRequests: t.procedure
    .input(
      type({
        'delegatedAdminRelationship-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'action' | 'action desc' | 'createdDateTime' | 'createdDateTime desc' | 'lastModifiedDateTime' | 'lastModifiedDateTime desc' | 'status' | 'status desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type("'id' | 'action' | 'createdDateTime' | 'lastModifiedDateTime' | 'status'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphDelegatedAdminRelationshipRequestCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTenantRelationshipsDelegatedAdminRelationshipsDelegatedAdminRelationshipIdRequests:
    t.procedure
      .input(
        type({
          'delegatedAdminRelationship-id': 'string',
          body: MicrosoftGraphDelegatedAdminRelationshipRequestSchema,
        }),
      )
      .output(MicrosoftGraphDelegatedAdminRelationshipRequestSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getTenantRelationshipsDelegatedAdminRelationshipsDelegatedAdminRelationshipIdRequestsCount:
    t.procedure
      .input(
        type({
          'delegatedAdminRelationship-id': 'string',
          '$search?': 'string',
          '$filter?': 'string',
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getTenantRelationshipsDelegatedAdminRelationshipsDelegatedAdminRelationshipIdRequestsDelegatedAdminRelationshipRequestId:
    t.procedure
      .input(
        type({
          'delegatedAdminRelationship-id': 'string',
          'delegatedAdminRelationshipRequest-id': 'string',
          '$select?': type(
            "'id' | 'action' | 'createdDateTime' | 'lastModifiedDateTime' | 'status'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphDelegatedAdminRelationshipRequestSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteTenantRelationshipsDelegatedAdminRelationshipsDelegatedAdminRelationshipIdRequestsDelegatedAdminRelationshipRequestId:
    t.procedure
      .input(
        type({
          'delegatedAdminRelationship-id': 'string',
          'delegatedAdminRelationshipRequest-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchTenantRelationshipsDelegatedAdminRelationshipsDelegatedAdminRelationshipIdRequestsDelegatedAdminRelationshipRequestId:
    t.procedure
      .input(
        type({
          'delegatedAdminRelationship-id': 'string',
          'delegatedAdminRelationshipRequest-id': 'string',
          body: MicrosoftGraphDelegatedAdminRelationshipRequestSchema,
        }),
      )
      .output(MicrosoftGraphDelegatedAdminRelationshipRequestSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
})
