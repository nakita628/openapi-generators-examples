import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  MicrosoftGraphExternalConnectorsConnectionOperationCollectionResponseSchema,
  MicrosoftGraphExternalConnectorsConnectionOperationSchema,
  MicrosoftGraphExternalConnectorsExternalConnectionCollectionResponseSchema,
  MicrosoftGraphExternalConnectorsExternalConnectionSchema,
  MicrosoftGraphExternalConnectorsExternalGroupCollectionResponseSchema,
  MicrosoftGraphExternalConnectorsExternalGroupSchema,
  MicrosoftGraphExternalConnectorsExternalItemCollectionResponseSchema,
  MicrosoftGraphExternalConnectorsExternalItemSchema,
  MicrosoftGraphExternalConnectorsIdentityCollectionResponseSchema,
  MicrosoftGraphExternalConnectorsIdentitySchema,
  MicrosoftGraphExternalConnectorsSchemaSchema,
} from '../components'

const t = initTRPC.create()

export const connectionsRouter = t.router({
  getConnections: t.procedure
    .input(
      type({
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'configuration' | 'configuration desc' | 'description' | 'description desc' | 'name' | 'name desc' | 'state' | 'state desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'configuration' | 'description' | 'name' | 'state' | 'groups' | 'items' | 'operations' | 'schema'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'groups' | 'items' | 'operations' | 'schema'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphExternalConnectorsExternalConnectionCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConnections: t.procedure
    .input(MicrosoftGraphExternalConnectorsExternalConnectionSchema)
    .output(MicrosoftGraphExternalConnectorsExternalConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConnectionsCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConnectionsExternalConnectionId: t.procedure
    .input(
      type({
        'externalConnection-id': 'string',
        '$select?': type(
          "'id' | 'configuration' | 'description' | 'name' | 'state' | 'groups' | 'items' | 'operations' | 'schema'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'groups' | 'items' | 'operations' | 'schema'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphExternalConnectorsExternalConnectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteConnectionsExternalConnectionId: t.procedure
    .input(type({ 'externalConnection-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchConnectionsExternalConnectionId: t.procedure
    .input(
      type({
        'externalConnection-id': 'string',
        body: MicrosoftGraphExternalConnectorsExternalConnectionSchema,
      }),
    )
    .output(MicrosoftGraphExternalConnectorsExternalConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConnectionsExternalConnectionIdGroups: t.procedure
    .input(
      type({
        'externalConnection-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'description' | 'description desc' | 'displayName' | 'displayName desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type("'id' | 'description' | 'displayName' | 'members'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'members'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphExternalConnectorsExternalGroupCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConnectionsExternalConnectionIdGroups: t.procedure
    .input(
      type({
        'externalConnection-id': 'string',
        body: MicrosoftGraphExternalConnectorsExternalGroupSchema,
      }),
    )
    .output(MicrosoftGraphExternalConnectorsExternalGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConnectionsExternalConnectionIdGroupsCount: t.procedure
    .input(type({ 'externalConnection-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConnectionsExternalConnectionIdGroupsExternalGroupId: t.procedure
    .input(
      type({
        'externalConnection-id': 'string',
        'externalGroup-id': 'string',
        '$select?': type("'id' | 'description' | 'displayName' | 'members'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'members'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphExternalConnectorsExternalGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteConnectionsExternalConnectionIdGroupsExternalGroupId: t.procedure
    .input(type({ 'externalConnection-id': 'string', 'externalGroup-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchConnectionsExternalConnectionIdGroupsExternalGroupId: t.procedure
    .input(
      type({
        'externalConnection-id': 'string',
        'externalGroup-id': 'string',
        body: MicrosoftGraphExternalConnectorsExternalGroupSchema,
      }),
    )
    .output(MicrosoftGraphExternalConnectorsExternalGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConnectionsExternalConnectionIdGroupsExternalGroupIdMembers: t.procedure
    .input(
      type({
        'externalConnection-id': 'string',
        'externalGroup-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type("'id' | 'id desc' | 'type' | 'type desc'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type("'id' | 'type'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphExternalConnectorsIdentityCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConnectionsExternalConnectionIdGroupsExternalGroupIdMembers: t.procedure
    .input(
      type({
        'externalConnection-id': 'string',
        'externalGroup-id': 'string',
        body: MicrosoftGraphExternalConnectorsIdentitySchema,
      }),
    )
    .output(MicrosoftGraphExternalConnectorsIdentitySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConnectionsExternalConnectionIdGroupsExternalGroupIdMembersCount: t.procedure
    .input(
      type({
        'externalConnection-id': 'string',
        'externalGroup-id': 'string',
        '$search?': 'string',
        '$filter?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConnectionsExternalConnectionIdGroupsExternalGroupIdMembersIdentityId: t.procedure
    .input(
      type({
        'externalConnection-id': 'string',
        'externalGroup-id': 'string',
        'identity-id': 'string',
        '$select?': type("'id' | 'type'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphExternalConnectorsIdentitySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteConnectionsExternalConnectionIdGroupsExternalGroupIdMembersIdentityId: t.procedure
    .input(
      type({
        'externalConnection-id': 'string',
        'externalGroup-id': 'string',
        'identity-id': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchConnectionsExternalConnectionIdGroupsExternalGroupIdMembersIdentityId: t.procedure
    .input(
      type({
        'externalConnection-id': 'string',
        'externalGroup-id': 'string',
        'identity-id': 'string',
        body: MicrosoftGraphExternalConnectorsIdentitySchema,
      }),
    )
    .output(MicrosoftGraphExternalConnectorsIdentitySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConnectionsExternalConnectionIdItems: t.procedure
    .input(
      type({
        'externalConnection-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'acl' | 'acl desc' | 'content' | 'content desc' | 'properties' | 'properties desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type("'id' | 'acl' | 'content' | 'properties'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphExternalConnectorsExternalItemCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConnectionsExternalConnectionIdItems: t.procedure
    .input(
      type({
        'externalConnection-id': 'string',
        body: MicrosoftGraphExternalConnectorsExternalItemSchema,
      }),
    )
    .output(MicrosoftGraphExternalConnectorsExternalItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConnectionsExternalConnectionIdItemsCount: t.procedure
    .input(type({ 'externalConnection-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConnectionsExternalConnectionIdItemsExternalItemId: t.procedure
    .input(
      type({
        'externalConnection-id': 'string',
        'externalItem-id': 'string',
        '$select?': type("'id' | 'acl' | 'content' | 'properties'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphExternalConnectorsExternalItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteConnectionsExternalConnectionIdItemsExternalItemId: t.procedure
    .input(type({ 'externalConnection-id': 'string', 'externalItem-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchConnectionsExternalConnectionIdItemsExternalItemId: t.procedure
    .input(
      type({
        'externalConnection-id': 'string',
        'externalItem-id': 'string',
        body: MicrosoftGraphExternalConnectorsExternalItemSchema,
      }),
    )
    .output(MicrosoftGraphExternalConnectorsExternalItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConnectionsExternalConnectionIdOperations: t.procedure
    .input(
      type({
        'externalConnection-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type("'id' | 'id desc' | 'error' | 'error desc' | 'status' | 'status desc'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type("'id' | 'error' | 'status'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphExternalConnectorsConnectionOperationCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConnectionsExternalConnectionIdOperations: t.procedure
    .input(
      type({
        'externalConnection-id': 'string',
        body: MicrosoftGraphExternalConnectorsConnectionOperationSchema,
      }),
    )
    .output(MicrosoftGraphExternalConnectorsConnectionOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConnectionsExternalConnectionIdOperationsCount: t.procedure
    .input(type({ 'externalConnection-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConnectionsExternalConnectionIdOperationsConnectionOperationId: t.procedure
    .input(
      type({
        'externalConnection-id': 'string',
        'connectionOperation-id': 'string',
        '$select?': type("'id' | 'error' | 'status'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphExternalConnectorsConnectionOperationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteConnectionsExternalConnectionIdOperationsConnectionOperationId: t.procedure
    .input(type({ 'externalConnection-id': 'string', 'connectionOperation-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchConnectionsExternalConnectionIdOperationsConnectionOperationId: t.procedure
    .input(
      type({
        'externalConnection-id': 'string',
        'connectionOperation-id': 'string',
        body: MicrosoftGraphExternalConnectorsConnectionOperationSchema,
      }),
    )
    .output(MicrosoftGraphExternalConnectorsConnectionOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConnectionsExternalConnectionIdSchema: t.procedure
    .input(
      type({
        'externalConnection-id': 'string',
        '$select?': type("'id' | 'baseType' | 'properties'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphExternalConnectorsSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteConnectionsExternalConnectionIdSchema: t.procedure
    .input(type({ 'externalConnection-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchConnectionsExternalConnectionIdSchema: t.procedure
    .input(
      type({
        'externalConnection-id': 'string',
        body: MicrosoftGraphExternalConnectorsSchemaSchema,
      }),
    )
    .output(MicrosoftGraphExternalConnectorsSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
