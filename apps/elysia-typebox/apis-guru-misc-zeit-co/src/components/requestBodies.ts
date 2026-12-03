import { t } from 'elysia'
import { DeploymentSchema, EventSchema } from './schemas'

export const AliasEventRequestBodySchema = t.Intersect([
  EventSchema,
  t.Object({
    payload: t.Object({
      alias: t.String(),
      aliasId: t.Optional(t.String()),
      deployment: t.Optional(DeploymentSchema),
      deploymentId: t.Optional(t.String()),
      deploymentUrl: t.Optional(t.String()),
      oldDeploymentId: t.Optional(t.String()),
      ruleCount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    }),
    type: t.Literal('alias'),
  }),
])

export const DeploymentErrorEventRequestBodySchema = t.Intersect([
  EventSchema,
  t.Object({
    payload: t.Object({
      deployment: DeploymentSchema,
      deploymentId: t.String(),
      name: t.String(),
      plan: t.String(),
      project: t.String(),
      regions: t.Optional(t.Array(t.String())),
      type: t.UnionEnum(['NPM', 'STATIC', 'DOCKER', 'LAMBDA'], { default: undefined }),
      url: t.String(),
    }),
    type: t.Literal('deployment-error'),
  }),
])

export const DeploymentEventRequestBodySchema = t.Intersect([
  EventSchema,
  t.Object({
    payload: t.Object({
      deployment: t.Optional(DeploymentSchema),
      deploymentId: t.Optional(t.String()),
      name: t.String(),
      plan: t.Optional(t.String()),
      project: t.Optional(t.String()),
      regions: t.Optional(t.Array(t.String())),
      scale: t.Optional(
        t.Object({
          bru1: t.Optional(
            t.Union([
              t.Object({
                maxInstances: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                minInstances: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              }),
              t.Null(),
            ]),
          ),
          iad1: t.Optional(
            t.Union([
              t.Object({
                maxInstances: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                minInstances: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              }),
              t.Null(),
            ]),
          ),
          sfo1: t.Optional(
            t.Union([
              t.Object({
                maxInstances: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                minInstances: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              }),
              t.Null(),
            ]),
          ),
        }),
      ),
      type: t.Optional(t.UnionEnum(['NPM', 'STATIC', 'DOCKER', 'LAMBDA'], { default: undefined })),
      url: t.Optional(t.String()),
    }),
    type: t.Literal('deployment'),
  }),
])

export const DeploymentReadyEventRequestBodySchema = t.Intersect([
  EventSchema,
  t.Object({
    payload: t.Object({
      deployment: DeploymentSchema,
      deploymentId: t.String(),
      name: t.String(),
      plan: t.String(),
      project: t.String(),
      regions: t.Optional(t.Array(t.String())),
      type: t.UnionEnum(['NPM', 'STATIC', 'DOCKER', 'LAMBDA'], { default: undefined }),
      url: t.String(),
    }),
    type: t.Literal('deployment-ready'),
  }),
])

export const DomainDeleteEventRequestBodySchema = t.Intersect([
  EventSchema,
  t.Object({
    payload: t.Object({ domainId: t.Optional(t.String()), name: t.String() }),
    type: t.Literal('domain-delete'),
  }),
])

export const DomainEventRequestBodySchema = t.Intersect([
  EventSchema,
  t.Object({
    payload: t.Object({
      domainId: t.Optional(t.String()),
      name: t.String(),
      zoneId: t.Optional(t.Number()),
    }),
    type: t.Literal('domain'),
  }),
])

export const DomainVerifyEventRequestBodySchema = t.Intersect([
  EventSchema,
  t.Object({
    payload: t.Object({ domainId: t.Optional(t.String()), name: t.String() }),
    type: t.Literal('domain-verify'),
  }),
])
