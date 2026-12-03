import { t, type UnwrapSchema } from 'elysia'

export const BucketsModel = {
  GetBucketsQuery: t.Object({
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 20 })),
    after: t.Optional(t.String()),
    org: t.Optional(t.String()),
    orgID: t.Optional(t.String()),
    name: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  GetBucketsHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  GetBucketsResponse401: t.Object({
    code: t.ReadonlyOptional(
      t.Literal('unauthorized', {
        description: 'The HTTP status code description. Default is `unauthorized`.\n',
        readOnly: true,
      }),
    ),
    message: t.ReadonlyOptional(
      t.String({
        description: 'A human-readable message that may contain detail about the error.',
        readOnly: true,
      }),
    ),
  }),
  PostBucketsHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  PostBucketsResponse401: t.Object({
    code: t.ReadonlyOptional(
      t.Literal('unauthorized', {
        description: 'The HTTP status code description. Default is `unauthorized`.\n',
        readOnly: true,
      }),
    ),
    message: t.ReadonlyOptional(
      t.String({
        description: 'A human-readable message that may contain detail about the error.',
        readOnly: true,
      }),
    ),
  }),
  GetBucketsIDParams: t.Object({ bucketID: t.String() }),
  GetBucketsIDHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  GetBucketsIDResponse401: t.Object({
    code: t.ReadonlyOptional(
      t.Literal('unauthorized', {
        description: 'The HTTP status code description. Default is `unauthorized`.\n',
        readOnly: true,
      }),
    ),
    message: t.ReadonlyOptional(
      t.String({
        description: 'A human-readable message that may contain detail about the error.',
        readOnly: true,
      }),
    ),
  }),
  DeleteBucketsIDParams: t.Object({ bucketID: t.String() }),
  DeleteBucketsIDHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  DeleteBucketsIDResponse401: t.Object({
    code: t.ReadonlyOptional(
      t.Literal('unauthorized', {
        description: 'The HTTP status code description. Default is `unauthorized`.\n',
        readOnly: true,
      }),
    ),
    message: t.ReadonlyOptional(
      t.String({
        description: 'A human-readable message that may contain detail about the error.',
        readOnly: true,
      }),
    ),
  }),
  PatchBucketsIDParams: t.Object({ bucketID: t.String() }),
  PatchBucketsIDHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  PatchBucketsIDResponse401: t.Object({
    code: t.ReadonlyOptional(
      t.Literal('unauthorized', {
        description: 'The HTTP status code description. Default is `unauthorized`.\n',
        readOnly: true,
      }),
    ),
    message: t.ReadonlyOptional(
      t.String({
        description: 'A human-readable message that may contain detail about the error.',
        readOnly: true,
      }),
    ),
  }),
  GetBucketsIDLabelsParams: t.Object({ bucketID: t.String() }),
  GetBucketsIDLabelsHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  GetBucketsIDLabelsResponse401: t.Object({
    code: t.ReadonlyOptional(
      t.Literal('unauthorized', {
        description: 'The HTTP status code description. Default is `unauthorized`.\n',
        readOnly: true,
      }),
    ),
    message: t.ReadonlyOptional(
      t.String({
        description: 'A human-readable message that may contain detail about the error.',
        readOnly: true,
      }),
    ),
  }),
  PostBucketsIDLabelsParams: t.Object({ bucketID: t.String() }),
  PostBucketsIDLabelsHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  PostBucketsIDLabelsResponse401: t.Object({
    code: t.ReadonlyOptional(
      t.Literal('unauthorized', {
        description: 'The HTTP status code description. Default is `unauthorized`.\n',
        readOnly: true,
      }),
    ),
    message: t.ReadonlyOptional(
      t.String({
        description: 'A human-readable message that may contain detail about the error.',
        readOnly: true,
      }),
    ),
  }),
  DeleteBucketsIDLabelsIDParams: t.Object({ bucketID: t.String(), labelID: t.String() }),
  DeleteBucketsIDLabelsIDHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  GetBucketsIDMembersParams: t.Object({ bucketID: t.String() }),
  GetBucketsIDMembersHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  GetBucketsIDMembersResponse401: t.Object({
    code: t.ReadonlyOptional(
      t.Literal('unauthorized', {
        description: 'The HTTP status code description. Default is `unauthorized`.\n',
        readOnly: true,
      }),
    ),
    message: t.ReadonlyOptional(
      t.String({
        description: 'A human-readable message that may contain detail about the error.',
        readOnly: true,
      }),
    ),
  }),
  PostBucketsIDMembersParams: t.Object({ bucketID: t.String() }),
  PostBucketsIDMembersHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  PostBucketsIDMembersResponse401: t.Object({
    code: t.ReadonlyOptional(
      t.Literal('unauthorized', {
        description: 'The HTTP status code description. Default is `unauthorized`.\n',
        readOnly: true,
      }),
    ),
    message: t.ReadonlyOptional(
      t.String({
        description: 'A human-readable message that may contain detail about the error.',
        readOnly: true,
      }),
    ),
  }),
  DeleteBucketsIDMembersIDParams: t.Object({ userID: t.String(), bucketID: t.String() }),
  DeleteBucketsIDMembersIDHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  DeleteBucketsIDMembersIDResponse401: t.Object({
    code: t.ReadonlyOptional(
      t.Literal('unauthorized', {
        description: 'The HTTP status code description. Default is `unauthorized`.\n',
        readOnly: true,
      }),
    ),
    message: t.ReadonlyOptional(
      t.String({
        description: 'A human-readable message that may contain detail about the error.',
        readOnly: true,
      }),
    ),
  }),
  GetBucketsIDOwnersParams: t.Object({ bucketID: t.String() }),
  GetBucketsIDOwnersHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  GetBucketsIDOwnersResponse401: t.Object({
    code: t.ReadonlyOptional(
      t.Literal('unauthorized', {
        description: 'The HTTP status code description. Default is `unauthorized`.\n',
        readOnly: true,
      }),
    ),
    message: t.ReadonlyOptional(
      t.String({
        description: 'A human-readable message that may contain detail about the error.',
        readOnly: true,
      }),
    ),
  }),
  PostBucketsIDOwnersParams: t.Object({ bucketID: t.String() }),
  PostBucketsIDOwnersHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  PostBucketsIDOwnersResponse401: t.Object({
    code: t.ReadonlyOptional(
      t.Literal('unauthorized', {
        description: 'The HTTP status code description. Default is `unauthorized`.\n',
        readOnly: true,
      }),
    ),
    message: t.ReadonlyOptional(
      t.String({
        description: 'A human-readable message that may contain detail about the error.',
        readOnly: true,
      }),
    ),
  }),
  DeleteBucketsIDOwnersIDParams: t.Object({ userID: t.String(), bucketID: t.String() }),
  DeleteBucketsIDOwnersIDHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  DeleteBucketsIDOwnersIDResponse401: t.Object({
    code: t.ReadonlyOptional(
      t.Literal('unauthorized', {
        description: 'The HTTP status code description. Default is `unauthorized`.\n',
        readOnly: true,
      }),
    ),
    message: t.ReadonlyOptional(
      t.String({
        description: 'A human-readable message that may contain detail about the error.',
        readOnly: true,
      }),
    ),
  }),
  getMeasurementSchemasParams: t.Object({ bucketID: t.String() }),
  getMeasurementSchemasQuery: t.Object({
    org: t.Optional(t.String()),
    orgID: t.Optional(t.String()),
    name: t.Optional(t.String()),
  }),
  getMeasurementSchemasResponse401: t.Object({
    code: t.ReadonlyOptional(
      t.Literal('unauthorized', {
        description: 'The HTTP status code description. Default is `unauthorized`.\n',
        readOnly: true,
      }),
    ),
    message: t.ReadonlyOptional(
      t.String({
        description: 'A human-readable message that may contain detail about the error.',
        readOnly: true,
      }),
    ),
  }),
  createMeasurementSchemaParams: t.Object({ bucketID: t.String() }),
  createMeasurementSchemaQuery: t.Object({
    org: t.Optional(t.String()),
    orgID: t.Optional(t.String()),
  }),
  createMeasurementSchemaResponse401: t.Object({
    code: t.ReadonlyOptional(
      t.Literal('unauthorized', {
        description: 'The HTTP status code description. Default is `unauthorized`.\n',
        readOnly: true,
      }),
    ),
    message: t.ReadonlyOptional(
      t.String({
        description: 'A human-readable message that may contain detail about the error.',
        readOnly: true,
      }),
    ),
  }),
  getMeasurementSchemaParams: t.Object({ bucketID: t.String(), measurementID: t.String() }),
  getMeasurementSchemaQuery: t.Object({
    org: t.Optional(t.String()),
    orgID: t.Optional(t.String()),
  }),
  getMeasurementSchemaResponse401: t.Object({
    code: t.ReadonlyOptional(
      t.Literal('unauthorized', {
        description: 'The HTTP status code description. Default is `unauthorized`.\n',
        readOnly: true,
      }),
    ),
    message: t.ReadonlyOptional(
      t.String({
        description: 'A human-readable message that may contain detail about the error.',
        readOnly: true,
      }),
    ),
  }),
  updateMeasurementSchemaParams: t.Object({ bucketID: t.String(), measurementID: t.String() }),
  updateMeasurementSchemaQuery: t.Object({
    org: t.Optional(t.String()),
    orgID: t.Optional(t.String()),
  }),
  updateMeasurementSchemaResponse401: t.Object({
    code: t.ReadonlyOptional(
      t.Literal('unauthorized', {
        description: 'The HTTP status code description. Default is `unauthorized`.\n',
        readOnly: true,
      }),
    ),
    message: t.ReadonlyOptional(
      t.String({
        description: 'A human-readable message that may contain detail about the error.',
        readOnly: true,
      }),
    ),
  }),
} as const

export type BucketsModel = {
  [k in keyof typeof BucketsModel]: UnwrapSchema<(typeof BucketsModel)[k]>
}
