import { t, type UnwrapSchema } from 'elysia'
import { LimitSchema, LinksSchema } from '../../components/schemas'

export const OrgsModel = {
  GetOrgsQuery: t.Object({
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 20 })),
    descending: t.Optional(t.Boolean({ default: false })),
    org: t.Optional(t.String()),
    orgID: t.Optional(t.String()),
    userID: t.Optional(t.String()),
  }),
  GetOrgsHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  GetOrgsResponse401: t.Object({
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
  PostOrgsHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  PostOrgsResponse401: t.Object({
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
  GetOrgsIDParams: t.Object({ orgID: t.String() }),
  GetOrgsIDHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  GetOrgsIDResponse401: t.Object({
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
  DeleteOrgsIDParams: t.Object({ orgID: t.String() }),
  DeleteOrgsIDHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  DeleteOrgsIDResponse401: t.Object({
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
  PatchOrgsIDParams: t.Object({ orgID: t.String() }),
  PatchOrgsIDHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  PatchOrgsIDResponse401: t.Object({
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
  GetOrgsIDSecretsParams: t.Object({ orgID: t.String() }),
  GetOrgsIDSecretsHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  PatchOrgsIDSecretsParams: t.Object({ orgID: t.String() }),
  PatchOrgsIDSecretsHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  GetOrgsIDMembersParams: t.Object({ orgID: t.String() }),
  GetOrgsIDMembersHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  GetOrgsIDMembersResponse401: t.Object({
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
  PostOrgsIDMembersParams: t.Object({ orgID: t.String() }),
  PostOrgsIDMembersHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  PostOrgsIDMembersResponse401: t.Object({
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
  DeleteOrgsIDMembersIDParams: t.Object({ userID: t.String(), orgID: t.String() }),
  DeleteOrgsIDMembersIDHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  DeleteOrgsIDMembersIDResponse401: t.Object({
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
  GetOrgsIDOwnersParams: t.Object({ orgID: t.String() }),
  GetOrgsIDOwnersHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  PostOrgsIDOwnersParams: t.Object({ orgID: t.String() }),
  PostOrgsIDOwnersHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  PostOrgsIDOwnersResponse401: t.Object({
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
  DeleteOrgsIDOwnersIDParams: t.Object({ userID: t.String(), orgID: t.String() }),
  DeleteOrgsIDOwnersIDHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  DeleteOrgsIDOwnersIDResponse401: t.Object({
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
  PostOrgsIDSecretsParams: t.Object({ orgID: t.String() }),
  PostOrgsIDSecretsHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  DeleteOrgsIDSecretsIDParams: t.Object({ orgID: t.String(), secretID: t.String() }),
  DeleteOrgsIDSecretsIDHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  GetOrgLimitsIDParams: t.Object({ orgID: t.String() }),
  GetOrgLimitsIDResponse200: t.Object(
    { links: t.Optional(LinksSchema), limits: t.Optional(LimitSchema) },
    { description: 'These are org limits similar to those configured in/by quartz.' },
  ),
  GetOrgUsageIDParams: t.Object({ orgID: t.String() }),
  GetOrgUsageIDQuery: t.Object({
    start: t.Integer({ format: 'unix timestamp', maximum: 9007199254740991 }),
    stop: t.Optional(t.Integer({ format: 'unix timestamp', maximum: 9007199254740991 })),
    raw: t.Optional(t.Boolean({ default: false })),
  }),
} as const

export type OrgsModel = { [k in keyof typeof OrgsModel]: UnwrapSchema<(typeof OrgsModel)[k]> }
