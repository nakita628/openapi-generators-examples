import { t, type UnwrapSchema } from 'elysia'

export const ServiceDependenciesModel = {
  createServiceDependencyHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  createServiceDependencyBody: t.Object({
    relationships: t.Optional(
      t.Array(
        t.Object({
          supporting_service: t.Optional(
            t.Object(
              { id: t.Optional(t.String()), type: t.Optional(t.String()) },
              { description: 'The reference to the service that supports the dependent service.' },
            ),
          ),
          dependent_service: t.Optional(
            t.Object(
              { id: t.Optional(t.String()), type: t.Optional(t.String()) },
              {
                description:
                  'The reference to the service that is dependent on the supporting service.',
              },
            ),
          ),
        }),
        { description: 'List of all service dependencies to be created.' },
      ),
    ),
  }),
  createServiceDependencyResponse200: t.Object({
    relationships: t.Optional(
      t.Array(
        t.Object({
          supporting_service: t.Optional(
            t.Object(
              { id: t.Optional(t.String()), type: t.Optional(t.String()) },
              { description: 'The reference to the service that supports the technical service.' },
            ),
          ),
          dependent_service: t.Optional(
            t.Object(
              { id: t.Optional(t.String()), type: t.Optional(t.String()) },
              {
                description:
                  'The reference to the service that is dependent on the technical service.',
              },
            ),
          ),
          id: t.Optional(t.String()),
          type: t.Optional(t.String()),
        }),
        { description: "List of all the technical service's dependencies" },
      ),
    ),
  }),
  createServiceDependencyResponse400: t.Unknown(),
  createServiceDependencyResponse401: t.Unknown(),
  createServiceDependencyResponse403: t.Unknown(),
  createServiceDependencyResponse404: t.Unknown(),
  getBusinessServiceServiceDependenciesParams: t.Object({ id: t.String() }),
  getBusinessServiceServiceDependenciesHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  getBusinessServiceServiceDependenciesResponse200: t.Object({
    relationships: t.Optional(
      t.Array(
        t.Object({
          supporting_service: t.Optional(
            t.Object(
              { id: t.Optional(t.String()), type: t.Optional(t.String()) },
              { description: 'The reference to the service that supports the Business Service.' },
            ),
          ),
          dependent_service: t.Optional(
            t.Object(
              { id: t.Optional(t.String()), type: t.Optional(t.String()) },
              {
                description:
                  'The reference to the service that is dependent on the Business Service.',
              },
            ),
          ),
          id: t.Optional(t.String()),
          type: t.Optional(t.String()),
        }),
        { description: "List of all the Business Service's dependencies." },
      ),
    ),
  }),
  getBusinessServiceServiceDependenciesResponse400: t.Unknown(),
  getBusinessServiceServiceDependenciesResponse401: t.Unknown(),
  getBusinessServiceServiceDependenciesResponse403: t.Unknown(),
  getBusinessServiceServiceDependenciesResponse404: t.Unknown(),
  deleteServiceDependencyHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  deleteServiceDependencyBody: t.Object({
    relationships: t.Optional(
      t.Array(
        t.Object({
          supporting_service: t.Optional(
            t.Object(
              { id: t.Optional(t.String()), type: t.Optional(t.String()) },
              { description: 'The reference to the service that supports the dependent service.' },
            ),
          ),
          dependent_service: t.Optional(
            t.Object(
              { id: t.Optional(t.String()), type: t.Optional(t.String()) },
              {
                description:
                  'The reference to the service that is dependent on the supporting service.',
              },
            ),
          ),
        }),
        { description: 'List of all service dependencies to be deleted.' },
      ),
    ),
  }),
  deleteServiceDependencyResponse200: t.Object({
    relationships: t.Optional(
      t.Array(
        t.Object({
          supporting_service: t.Optional(
            t.Object(
              { id: t.Optional(t.String()), type: t.Optional(t.String()) },
              { description: 'The reference to the service that supports the technical service.' },
            ),
          ),
          dependent_service: t.Optional(
            t.Object(
              { id: t.Optional(t.String()), type: t.Optional(t.String()) },
              {
                description:
                  'The reference to the service that is dependent on the technical service.',
              },
            ),
          ),
          id: t.Optional(t.String()),
          type: t.Optional(t.String()),
        }),
        { description: "List of all the technical service's dependencies" },
      ),
    ),
  }),
  deleteServiceDependencyResponse400: t.Unknown(),
  deleteServiceDependencyResponse401: t.Unknown(),
  deleteServiceDependencyResponse403: t.Unknown(),
  deleteServiceDependencyResponse404: t.Unknown(),
  getTechnicalServiceServiceDependenciesParams: t.Object({ id: t.String() }),
  getTechnicalServiceServiceDependenciesHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  getTechnicalServiceServiceDependenciesResponse200: t.Object({
    relationships: t.Optional(
      t.Array(
        t.Object({
          supporting_service: t.Optional(
            t.Object(
              { id: t.Optional(t.String()), type: t.Optional(t.String()) },
              { description: 'The reference to the service that supports the technical service.' },
            ),
          ),
          dependent_service: t.Optional(
            t.Object(
              { id: t.Optional(t.String()), type: t.Optional(t.String()) },
              {
                description:
                  'The reference to the service that is dependent on the technical service.',
              },
            ),
          ),
          id: t.Optional(t.String()),
          type: t.Optional(t.String()),
        }),
        { description: "List of all the technical service's dependencies" },
      ),
    ),
  }),
  getTechnicalServiceServiceDependenciesResponse400: t.Unknown(),
  getTechnicalServiceServiceDependenciesResponse401: t.Unknown(),
  getTechnicalServiceServiceDependenciesResponse403: t.Unknown(),
  getTechnicalServiceServiceDependenciesResponse404: t.Unknown(),
} as const

export type ServiceDependenciesModel = {
  [k in keyof typeof ServiceDependenciesModel]: UnwrapSchema<(typeof ServiceDependenciesModel)[k]>
}
