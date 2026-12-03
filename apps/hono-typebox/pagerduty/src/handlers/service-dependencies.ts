import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const serviceDependenciesHandler = new Hono()
  .post(
    '/service_dependencies/associate',
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.pagerduty+json;version=2' })),
        'content-type': Type.Optional(
          Type.Literal('application/json', { default: 'application/json' }),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        relationships: Type.Optional(
          Type.Array(
            Type.Object({
              supporting_service: Type.Optional(
                Type.Object(
                  { id: Type.Optional(Type.String()), type: Type.Optional(Type.String()) },
                  {
                    description:
                      'The reference to the service that supports the dependent service.',
                  },
                ),
              ),
              dependent_service: Type.Optional(
                Type.Object(
                  { id: Type.Optional(Type.String()), type: Type.Optional(Type.String()) },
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/service_dependencies/business_services/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.pagerduty+json;version=2' })),
        'content-type': Type.Optional(
          Type.Literal('application/json', { default: 'application/json' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/service_dependencies/disassociate',
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.pagerduty+json;version=2' })),
        'content-type': Type.Optional(
          Type.Literal('application/json', { default: 'application/json' }),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        relationships: Type.Optional(
          Type.Array(
            Type.Object({
              supporting_service: Type.Optional(
                Type.Object(
                  { id: Type.Optional(Type.String()), type: Type.Optional(Type.String()) },
                  {
                    description:
                      'The reference to the service that supports the dependent service.',
                  },
                ),
              ),
              dependent_service: Type.Optional(
                Type.Object(
                  { id: Type.Optional(Type.String()), type: Type.Optional(Type.String()) },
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/service_dependencies/technical_services/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.pagerduty+json;version=2' })),
        'content-type': Type.Optional(
          Type.Literal('application/json', { default: 'application/json' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
