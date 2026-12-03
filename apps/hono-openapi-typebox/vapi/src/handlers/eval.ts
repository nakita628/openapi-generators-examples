import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CreatePersonalityDTOSchema,
  PersonalitySchema,
  UpdatePersonalityDTOSchema,
  PersonalityInUseConflictResponseDTOSchema,
  CreateScenarioDTOSchema,
  ScenarioSchema,
  UpdateScenarioDTOSchema,
  ScenarioInUseConflictResponseDTOSchema,
  CreateSimulationRunDTOSchema,
  CreateSimulationRunResponseSchema,
  SimulationRunPaymentRequiredResponseSchema,
  SimulationRunSchema,
  SimulationRunsPaginatedResponseSchema,
  SimulationRunItemSchema,
  SimulationRunItemsPaginatedResponseSchema,
  CreateSimulationSuiteDTOSchema,
  SimulationSuiteSchema,
  SimulationSuitesPaginatedResponseSchema,
  UpdateSimulationSuiteDTOSchema,
  SimulationOnboardingErrorDTOSchema,
  SimulationOnboardingRequirementsDraftDTOSchema,
  SimulationOnboardingRequirementsCreateDTOSchema,
  SimulationOnboardingSuiteCreateDTOSchema,
  SimulationOnboardingSuiteViewDTOSchema,
  SimulationOnboardingSuiteUpdateDTOSchema,
  CreateSimulationDTOSchema,
  SimulationSchema,
  SimulationConcurrencyResponseSchema,
  UpdateSimulationDTOSchema,
  CreateEvalDTOSchema,
  EvalSchema,
  EvalPaginatedResponseSchema,
  UpdateEvalDTOSchema,
  CreateEvalRunDTOSchema,
  EvalRunSchema,
  EvalRunPaginatedResponseSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const evalHandler = new Hono()
  .get(
    '/eval/simulation/personality',
    describeRoute({
      operationId: 'PersonalityController_findAll',
      summary: 'List Personalities',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(PersonalitySchema))),
            },
          },
        },
      },
      tags: ['Simulation Personalities'],
      security: [{ bearer: [] }],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sortOrder: Type.Optional(Type.Union([Type.Literal('ASC'), Type.Literal('DESC')])),
          sortBy: Type.Optional(
            Type.Union([Type.Literal('createdAt'), Type.Literal('duration'), Type.Literal('cost')]),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                    (value) => Number.isFinite(Number(value)),
                    () => 'must be a finite number',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          createdAtGt: Type.Optional(Type.String({ format: 'date-time' })),
          createdAtLt: Type.Optional(Type.String({ format: 'date-time' })),
          createdAtGe: Type.Optional(Type.String({ format: 'date-time' })),
          createdAtLe: Type.Optional(Type.String({ format: 'date-time' })),
          updatedAtGt: Type.Optional(Type.String({ format: 'date-time' })),
          updatedAtLt: Type.Optional(Type.String({ format: 'date-time' })),
          updatedAtGe: Type.Optional(Type.String({ format: 'date-time' })),
          updatedAtLe: Type.Optional(Type.String({ format: 'date-time' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eval/simulation/personality',
    describeRoute({
      operationId: 'PersonalityController_create',
      summary: 'Create Personality',
      responses: {
        '201': {
          description: '',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PersonalitySchema)) },
          },
        },
      },
      tags: ['Simulation Personalities'],
      security: [{ bearer: [] }],
    }),
    validator('json', toStandardSchemaV1(CreatePersonalityDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eval/simulation/personality/:id',
    describeRoute({
      operationId: 'PersonalityController_findOne',
      summary: 'Get Personality',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PersonalitySchema)) },
          },
        },
      },
      tags: ['Simulation Personalities'],
      security: [{ bearer: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/eval/simulation/personality/:id',
    describeRoute({
      operationId: 'PersonalityController_remove',
      summary: 'Delete Personality',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PersonalitySchema)) },
          },
        },
        '409': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PersonalityInUseConflictResponseDTOSchema)),
            },
          },
        },
      },
      tags: ['Simulation Personalities'],
      security: [{ bearer: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/eval/simulation/personality/:id',
    describeRoute({
      operationId: 'PersonalityController_update',
      summary: 'Update Personality',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PersonalitySchema)) },
          },
        },
      },
      tags: ['Simulation Personalities'],
      security: [{ bearer: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator('json', toStandardSchemaV1(UpdatePersonalityDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eval/simulation/scenario',
    describeRoute({
      operationId: 'ScenarioController_findAll',
      summary: 'List Scenarios',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(ScenarioSchema))),
            },
          },
        },
      },
      tags: ['Simulation Scenarios'],
      security: [{ bearer: [] }],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          idAny: Type.Optional(Type.Array(Type.String())),
          name: Type.Optional(Type.String()),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sortOrder: Type.Optional(Type.Union([Type.Literal('ASC'), Type.Literal('DESC')])),
          sortBy: Type.Optional(
            Type.Union([Type.Literal('createdAt'), Type.Literal('duration'), Type.Literal('cost')]),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                    (value) => Number.isFinite(Number(value)),
                    () => 'must be a finite number',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          createdAtGt: Type.Optional(Type.String({ format: 'date-time' })),
          createdAtLt: Type.Optional(Type.String({ format: 'date-time' })),
          createdAtGe: Type.Optional(Type.String({ format: 'date-time' })),
          createdAtLe: Type.Optional(Type.String({ format: 'date-time' })),
          updatedAtGt: Type.Optional(Type.String({ format: 'date-time' })),
          updatedAtLt: Type.Optional(Type.String({ format: 'date-time' })),
          updatedAtGe: Type.Optional(Type.String({ format: 'date-time' })),
          updatedAtLe: Type.Optional(Type.String({ format: 'date-time' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eval/simulation/scenario',
    describeRoute({
      operationId: 'ScenarioController_create',
      summary: 'Create Scenario',
      responses: {
        '201': {
          description: '',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ScenarioSchema)) } },
        },
      },
      tags: ['Simulation Scenarios'],
      security: [{ bearer: [] }],
    }),
    validator('json', toStandardSchemaV1(CreateScenarioDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eval/simulation/scenario/:id',
    describeRoute({
      operationId: 'ScenarioController_findOne',
      summary: 'Get Scenario',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ScenarioSchema)) } },
        },
      },
      tags: ['Simulation Scenarios'],
      security: [{ bearer: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/eval/simulation/scenario/:id',
    describeRoute({
      operationId: 'ScenarioController_remove',
      summary: 'Delete Scenario',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ScenarioSchema)) } },
        },
        '409': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ScenarioInUseConflictResponseDTOSchema)),
            },
          },
        },
      },
      tags: ['Simulation Scenarios'],
      security: [{ bearer: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/eval/simulation/scenario/:id',
    describeRoute({
      operationId: 'ScenarioController_update',
      summary: 'Update Scenario',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ScenarioSchema)) } },
        },
      },
      tags: ['Simulation Scenarios'],
      security: [{ bearer: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator('json', toStandardSchemaV1(UpdateScenarioDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eval/simulation/run',
    describeRoute({
      operationId: 'SimulationRunController_findAll',
      summary: 'List Simulation Runs',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Array(SimulationRunSchema),
                    SimulationRunsPaginatedResponseSchema,
                  ]),
                ),
              ),
            },
          },
        },
      },
      tags: ['Simulation Runs'],
      security: [{ bearer: [] }],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          suiteId: Type.Optional(
            Type.Array(Type.String({ format: 'uuid' }), { maxItems: 100, uniqueItems: true }),
          ),
          status: Type.Optional(
            Type.Union([Type.Literal('queued'), Type.Literal('running'), Type.Literal('ended')]),
          ),
          filterStatus: Type.Optional(
            Type.Union([Type.Literal('passed'), Type.Literal('failed'), Type.Literal('running')]),
          ),
          targetType: Type.Optional(Type.Union([Type.Literal('assistant'), Type.Literal('squad')])),
          targetId: Type.Optional(Type.String({ format: 'uuid' })),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sortOrder: Type.Optional(Type.Union([Type.Literal('ASC'), Type.Literal('DESC')])),
          sortBy: Type.Optional(
            Type.Union([Type.Literal('createdAt'), Type.Literal('duration'), Type.Literal('cost')]),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                    (value) => Number.isFinite(Number(value)),
                    () => 'must be a finite number',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          createdAtGt: Type.Optional(Type.String({ format: 'date-time' })),
          createdAtLt: Type.Optional(Type.String({ format: 'date-time' })),
          createdAtGe: Type.Optional(Type.String({ format: 'date-time' })),
          createdAtLe: Type.Optional(Type.String({ format: 'date-time' })),
          updatedAtGt: Type.Optional(Type.String({ format: 'date-time' })),
          updatedAtLt: Type.Optional(Type.String({ format: 'date-time' })),
          updatedAtGe: Type.Optional(Type.String({ format: 'date-time' })),
          updatedAtLe: Type.Optional(Type.String({ format: 'date-time' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eval/simulation/run',
    describeRoute({
      operationId: 'SimulationRunController_create',
      summary: 'Create Simulation Run',
      responses: {
        '201': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateSimulationRunResponseSchema)),
            },
          },
        },
        '402': {
          description: 'The organization is not eligible to start this run.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SimulationRunPaymentRequiredResponseSchema)),
            },
          },
        },
        '409': {
          description:
            'The Idempotency-Key was already used with a different request body, or a concurrent request with the same key did not complete.',
        },
      },
      tags: ['Simulation Runs'],
      security: [{ bearer: [] }],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'idempotency-key': Type.Optional(Type.String()),
          'user-agent': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(CreateSimulationRunDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eval/simulation/run/:id',
    describeRoute({
      operationId: 'SimulationRunController_findOne',
      summary: 'Get Simulation Run',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SimulationRunSchema)) },
          },
        },
      },
      tags: ['Simulation Runs'],
      security: [{ bearer: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/eval/simulation/run/:id',
    describeRoute({
      operationId: 'SimulationRunController_cancelGroup',
      summary: 'Cancel Simulation Run',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SimulationRunSchema)) },
          },
        },
      },
      tags: ['Simulation Runs'],
      security: [{ bearer: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eval/simulation/run/:id/item',
    describeRoute({
      operationId: 'SimulationRunController_findItems',
      summary: 'List Simulation Run Items',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Array(SimulationRunItemSchema),
                    SimulationRunItemsPaginatedResponseSchema,
                  ]),
                ),
              ),
            },
          },
        },
      },
      tags: ['Simulation Runs', 'Simulation Run Items'],
      security: [{ bearer: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          simulationId: Type.Optional(Type.String({ format: 'uuid' })),
          runId: Type.Optional(Type.String({ format: 'uuid' })),
          status: Type.Optional(
            Type.Union([
              Type.Literal('queued'),
              Type.Literal('running'),
              Type.Literal('evaluating'),
              Type.Literal('passed'),
              Type.Literal('failed'),
              Type.Literal('canceled'),
            ]),
          ),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sortOrder: Type.Optional(Type.Union([Type.Literal('ASC'), Type.Literal('DESC')])),
          sortBy: Type.Optional(
            Type.Union([Type.Literal('createdAt'), Type.Literal('duration'), Type.Literal('cost')]),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                    (value) => Number.isFinite(Number(value)),
                    () => 'must be a finite number',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          createdAtGt: Type.Optional(Type.String({ format: 'date-time' })),
          createdAtLt: Type.Optional(Type.String({ format: 'date-time' })),
          createdAtGe: Type.Optional(Type.String({ format: 'date-time' })),
          createdAtLe: Type.Optional(Type.String({ format: 'date-time' })),
          updatedAtGt: Type.Optional(Type.String({ format: 'date-time' })),
          updatedAtLt: Type.Optional(Type.String({ format: 'date-time' })),
          updatedAtGe: Type.Optional(Type.String({ format: 'date-time' })),
          updatedAtLe: Type.Optional(Type.String({ format: 'date-time' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eval/simulation/run/:id/item/:itemId',
    describeRoute({
      operationId: 'SimulationRunController_findItem',
      summary: 'Get Simulation Run Item',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SimulationRunItemSchema)) },
          },
        },
      },
      tags: ['Simulation Runs', 'Simulation Run Items'],
      security: [{ bearer: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String(), itemId: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/eval/simulation/run/:id/item/:itemId',
    describeRoute({
      operationId: 'SimulationRunController_cancelItem',
      summary: 'Cancel Simulation Run Item',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SimulationRunItemSchema)) },
          },
        },
      },
      tags: ['Simulation Runs', 'Simulation Run Items'],
      security: [{ bearer: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String(), itemId: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eval/simulation/run/:id/item/:itemId/generate',
    describeRoute({
      operationId: 'SimulationRunController_generateSuggestions',
      summary: 'Generate Improvement Suggestions',
      responses: { '201': { description: '' } },
      tags: ['Simulation Runs', 'Simulation Run Items'],
      security: [{ bearer: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String(), itemId: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ force: Type.String(), persist: Type.Optional(Type.String()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eval/simulation/suite',
    describeRoute({
      operationId: 'SimulationSuiteController_findAll',
      summary: 'List Simulation Suites',
      description:
        'Returns a pagination envelope when page, limit, name, assistantId, or squadId is supplied; otherwise returns the legacy array.',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Array(SimulationSuiteSchema),
                    SimulationSuitesPaginatedResponseSchema,
                  ]),
                ),
              ),
            },
          },
        },
      },
      tags: ['Simulation Suites'],
      security: [{ bearer: [] }],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          assistantId: Type.Optional(
            Type.Array(Type.String({ format: 'uuid' }), { maxItems: 100, uniqueItems: true }),
          ),
          squadId: Type.Optional(
            Type.Array(Type.String({ format: 'uuid' }), { maxItems: 100, uniqueItems: true }),
          ),
          name: Type.Optional(Type.String()),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sortOrder: Type.Optional(Type.Union([Type.Literal('ASC'), Type.Literal('DESC')])),
          sortBy: Type.Optional(
            Type.Union([Type.Literal('createdAt'), Type.Literal('duration'), Type.Literal('cost')]),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                    (value) => Number.isFinite(Number(value)),
                    () => 'must be a finite number',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          createdAtGt: Type.Optional(Type.String({ format: 'date-time' })),
          createdAtLt: Type.Optional(Type.String({ format: 'date-time' })),
          createdAtGe: Type.Optional(Type.String({ format: 'date-time' })),
          createdAtLe: Type.Optional(Type.String({ format: 'date-time' })),
          updatedAtGt: Type.Optional(Type.String({ format: 'date-time' })),
          updatedAtLt: Type.Optional(Type.String({ format: 'date-time' })),
          updatedAtGe: Type.Optional(Type.String({ format: 'date-time' })),
          updatedAtLe: Type.Optional(Type.String({ format: 'date-time' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eval/simulation/suite',
    describeRoute({
      operationId: 'SimulationSuiteController_create',
      summary: 'Create Simulation Suite',
      responses: {
        '201': {
          description: '',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SimulationSuiteSchema)) },
          },
        },
      },
      tags: ['Simulation Suites'],
      security: [{ bearer: [] }],
    }),
    validator('json', toStandardSchemaV1(CreateSimulationSuiteDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eval/simulation/suite/:id/duplicate',
    describeRoute({
      operationId: 'SimulationSuiteController_duplicate',
      summary: 'Duplicate simulation suite',
      responses: {
        '201': {
          description: '',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SimulationSuiteSchema)) },
          },
        },
        '404': { description: 'Simulation suite not found' },
        '409': { description: 'Simulation suite graph is invalid' },
      },
      tags: ['Simulation Suites'],
      security: [{ bearer: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eval/simulation/suite/:id',
    describeRoute({
      operationId: 'SimulationSuiteController_findOne',
      summary: 'Get Simulation Suite',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SimulationSuiteSchema)) },
          },
        },
      },
      tags: ['Simulation Suites'],
      security: [{ bearer: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/eval/simulation/suite/:id',
    describeRoute({
      operationId: 'SimulationSuiteController_remove',
      summary: 'Delete Simulation Suite',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SimulationSuiteSchema)) },
          },
        },
      },
      tags: ['Simulation Suites'],
      security: [{ bearer: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/eval/simulation/suite/:id',
    describeRoute({
      operationId: 'SimulationSuiteController_update',
      summary: 'Update Simulation Suite',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SimulationSuiteSchema)) },
          },
        },
      },
      tags: ['Simulation Suites'],
      security: [{ bearer: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator('json', toStandardSchemaV1(UpdateSimulationSuiteDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eval/simulation/onboarding/requirements',
    describeRoute({
      operationId: 'SimulationOnboardingController_requirementsDraft',
      summary: 'Draft simulation requirements',
      description:
        "Generate draft test requirements from an assistant's prompt, tools, and handoff configuration. The response includes numbered requirements describing expected behavior and open questions about behavior that needs clarification. Use this endpoint before generating a simulation suite.\n\nReview the requirements and resolve any open questions. To revise a draft, send it as `previousDraft` together with natural-language `feedback` describing the changes or answers. Once the requirements are ready, pass them to `POST /eval/simulation/onboarding/suite`.\n\nRequests can take up to 2 minutes. Each organization can draft requirements 60 times per UTC day, shared with the dashboard. A 429 `SIMULATION_ONBOARDING_QUOTA_EXCEEDED` response means the daily limit has been reached. Wait until the limit resets at 00:00 UTC before retrying.",
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SimulationOnboardingRequirementsDraftDTOSchema)),
            },
          },
        },
        '400': {
          description:
            'The body is invalid, or `previousDraft` and `feedback` were not sent together.',
        },
        '403': { description: "The key can't create simulation suites." },
        '404': {
          description:
            "The assistant wasn't found, or the org doesn't have API access to these endpoints yet.",
        },
        '429': {
          description:
            "`SIMULATION_ONBOARDING_QUOTA_EXCEEDED`: the org drafted 60 times today. Don't retry; the limit resets at 00:00 UTC (`Retry-After`).",
          headers: {
            'Retry-After': {
              description: 'Seconds to wait before retrying, when retrying is useful.',
              required: false,
              schema: { type: 'integer' },
            },
          },
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SimulationOnboardingErrorDTOSchema)),
            },
          },
        },
        '502': { description: 'The model failed to generate a usable result. Retry.' },
        '503': {
          description:
            'Simulation generation is paused, no caller personalities are configured, or the quota store is unavailable for a private-key request. Quota outages return SIMULATION_ONBOARDING_QUOTA_UNAVAILABLE with Retry-After; retry with the same key.',
          headers: {
            'Retry-After': {
              description: 'Seconds to wait before retrying, when retrying is useful.',
              required: false,
              schema: { type: 'integer' },
            },
          },
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    SimulationOnboardingErrorDTOSchema,
                    Type.Object({
                      statusCode: Type.Number(),
                      message: Type.String(),
                      error: Type.String(),
                    }),
                  ]),
                ),
              ),
            },
          },
        },
        '504': { description: 'Drafting took too long. Retry.' },
      },
      tags: ['Simulation Suites'],
      security: [{ bearer: [] }],
    }),
    validator('json', toStandardSchemaV1(SimulationOnboardingRequirementsCreateDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eval/simulation/onboarding/suite',
    describeRoute({
      operationId: 'SimulationOnboardingController_suiteCreate',
      summary: 'Generate a simulation suite',
      description:
        'Generate and save a simulation suite from reviewed test requirements, and assign it to an assistant. First draft requirements with `POST /eval/simulation/onboarding/requirements`. The response includes the saved suite, its simulations, and requirement coverage, including any gaps.\n\nRequests can take up to 3 minutes. Set a client timeout of at least 200 seconds.\n\nUse a unique `idempotencyKey` for each suite generation request. Retrying with the same key does not create a duplicate suite:\n- On a timeout or a 5xx (502, 504, 524), retry with the same key. You get the saved suite, a 409 while it is still generating, or a fresh generation if the first one never saved.\n- On a 409 `SIMULATION_ONBOARDING_GENERATION_IN_PROGRESS`, the first request is still generating. Wait `Retry-After` seconds (15) and retry with the same key.\n- On a 409 `SIMULATION_ONBOARDING_IDEMPOTENCY_KEY_REUSED`, the key was used for a different assistant or requirements. Send a new key.\n\nReview the generated simulations and coverage gaps. Revise the suite with `PATCH /eval/simulation/onboarding/suite/{suiteId}`, then run it with `POST /eval/simulation/run`.\n\nEach organization can generate 20 suites per UTC day, shared with the dashboard, and 2 at a time. A retry that returns a saved suite does not count toward these limits. On a 429 `SIMULATION_ONBOARDING_CONCURRENCY_LIMITED`, wait `Retry-After` seconds (30) before retrying. On a 429 `SIMULATION_ONBOARDING_QUOTA_EXCEEDED`, wait until the daily limit resets at 00:00 UTC before retrying.',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SimulationOnboardingSuiteViewDTOSchema)),
            },
          },
        },
        '400': {
          description:
            "The body is invalid, or the generated suite uses something the org's data-region policy doesn't allow, so it isn't saved.",
        },
        '403': { description: "The key can't create simulation suites." },
        '404': {
          description:
            "The assistant wasn't found, or the org doesn't have API access to these endpoints yet.",
        },
        '409': {
          description:
            '`SIMULATION_ONBOARDING_GENERATION_IN_PROGRESS`: a request with this key is still generating; retry with the same key after `Retry-After`. `SIMULATION_ONBOARDING_IDEMPOTENCY_KEY_REUSED`: the key was used for other requirements; send a new key.',
          headers: {
            'Retry-After': {
              description: 'Seconds to wait before retrying, when retrying is useful.',
              required: false,
              schema: { type: 'integer' },
            },
          },
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SimulationOnboardingErrorDTOSchema)),
            },
          },
        },
        '422': {
          description:
            "None of the requirements can be checked in a chat simulation, or an MCP server's tools could not be listed, so simulations would call them for real. Fix the requirements or the server and retry.",
        },
        '429': {
          description:
            "`SIMULATION_ONBOARDING_CONCURRENCY_LIMITED`: the org already has 2 suites generating; retry after `Retry-After`. `SIMULATION_ONBOARDING_QUOTA_EXCEEDED`: the org generated 20 suites today; don't retry, the limit resets at 00:00 UTC.",
          headers: {
            'Retry-After': {
              description: 'Seconds to wait before retrying, when retrying is useful.',
              required: false,
              schema: { type: 'integer' },
            },
          },
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SimulationOnboardingErrorDTOSchema)),
            },
          },
        },
        '502': { description: 'The model failed to generate a usable result. Retry.' },
        '503': {
          description:
            'Simulation generation is paused, no caller personalities are configured, or the quota store is unavailable for a private-key request. Quota outages return SIMULATION_ONBOARDING_QUOTA_UNAVAILABLE with Retry-After; retry with the same key.',
          headers: {
            'Retry-After': {
              description: 'Seconds to wait before retrying, when retrying is useful.',
              required: false,
              schema: { type: 'integer' },
            },
          },
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    SimulationOnboardingErrorDTOSchema,
                    Type.Object({
                      statusCode: Type.Number(),
                      message: Type.String(),
                      error: Type.String(),
                    }),
                  ]),
                ),
              ),
            },
          },
        },
        '504': {
          description:
            'Generation took too long. Retry with the same `idempotencyKey`: it may still save.',
        },
      },
      tags: ['Simulation Suites'],
      security: [{ bearer: [] }],
    }),
    validator('json', toStandardSchemaV1(SimulationOnboardingSuiteCreateDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/eval/simulation/onboarding/suite/:suiteId',
    describeRoute({
      operationId: 'SimulationOnboardingController_suiteUpdate',
      summary: 'Edit a generated simulation suite',
      description:
        'Revise a suite created by `POST /eval/simulation/onboarding/suite`. Remove simulations, rewrite scenarios using natural-language instructions, or set `retryFailed` to regenerate scenarios that failed or exceeded generation limits. The response includes the updated suite and requirement coverage.\n\nRequests can take up to 2 minutes.\n\nSend a new `patchKey` for each edit. Replaying an applied key changes nothing and returns the current suite, with `failedEditSimulationIds` listing the simulations that edit could not rewrite, so retry a timeout or a 5xx with the same key. A suite remembers its last 50 keys, so never reuse one.\n\nEach organization can make 60 edits per UTC day, shared with the dashboard. Requests that only remove simulations and replays of applied edits do not count toward this limit. On a 429 `SIMULATION_ONBOARDING_QUOTA_EXCEEDED`, wait until the daily limit resets at 00:00 UTC before retrying.',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SimulationOnboardingSuiteViewDTOSchema)),
            },
          },
        },
        '400': {
          description:
            "The body is invalid, or the edited suite uses something the org's data-region policy doesn't allow, so it isn't saved.",
        },
        '403': { description: "The key can't edit simulation suites." },
        '404': {
          description:
            "The suite wasn't generated by `POST /eval/simulation/onboarding/suite` in this org, or the org doesn't have API access to these endpoints yet.",
        },
        '422': {
          description:
            "An MCP server's tools could not be listed, so simulations would call them for real instead of a mock. Check the server is reachable and retry.",
        },
        '429': {
          description:
            "`SIMULATION_ONBOARDING_QUOTA_EXCEEDED`: the org made 60 edits today. Don't retry; the limit resets at 00:00 UTC.",
          headers: {
            'Retry-After': {
              description: 'Seconds to wait before retrying, when retrying is useful.',
              required: false,
              schema: { type: 'integer' },
            },
          },
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SimulationOnboardingErrorDTOSchema)),
            },
          },
        },
        '502': { description: 'The model failed to generate a usable result. Retry.' },
        '503': {
          description:
            'Simulation generation is paused, no caller personalities are configured, or the quota store is unavailable for a private-key request. Quota outages return SIMULATION_ONBOARDING_QUOTA_UNAVAILABLE with Retry-After; retry with the same key.',
          headers: {
            'Retry-After': {
              description: 'Seconds to wait before retrying, when retrying is useful.',
              required: false,
              schema: { type: 'integer' },
            },
          },
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    SimulationOnboardingErrorDTOSchema,
                    Type.Object({
                      statusCode: Type.Number(),
                      message: Type.String(),
                      error: Type.String(),
                    }),
                  ]),
                ),
              ),
            },
          },
        },
        '504': { description: 'The edit took too long. Retry with the same `patchKey`.' },
      },
      tags: ['Simulation Suites'],
      security: [{ bearer: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ suiteId: Type.String() }))),
    validator('json', toStandardSchemaV1(SimulationOnboardingSuiteUpdateDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eval/simulation',
    describeRoute({
      operationId: 'SimulationController_findAll',
      summary: 'List Simulations',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(SimulationSchema))),
            },
          },
        },
      },
      tags: ['Simulations'],
      security: [{ bearer: [] }],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          idAny: Type.Optional(Type.Array(Type.String())),
          standaloneOnly: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sortOrder: Type.Optional(Type.Union([Type.Literal('ASC'), Type.Literal('DESC')])),
          sortBy: Type.Optional(
            Type.Union([Type.Literal('createdAt'), Type.Literal('duration'), Type.Literal('cost')]),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                    (value) => Number.isFinite(Number(value)),
                    () => 'must be a finite number',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          createdAtGt: Type.Optional(Type.String({ format: 'date-time' })),
          createdAtLt: Type.Optional(Type.String({ format: 'date-time' })),
          createdAtGe: Type.Optional(Type.String({ format: 'date-time' })),
          createdAtLe: Type.Optional(Type.String({ format: 'date-time' })),
          updatedAtGt: Type.Optional(Type.String({ format: 'date-time' })),
          updatedAtLt: Type.Optional(Type.String({ format: 'date-time' })),
          updatedAtGe: Type.Optional(Type.String({ format: 'date-time' })),
          updatedAtLe: Type.Optional(Type.String({ format: 'date-time' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eval/simulation',
    describeRoute({
      operationId: 'SimulationController_create',
      summary: 'Create Simulation',
      responses: {
        '201': {
          description: '',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SimulationSchema)) },
          },
        },
      },
      tags: ['Simulations'],
      security: [{ bearer: [] }],
    }),
    validator('json', toStandardSchemaV1(CreateSimulationDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eval/simulation/concurrency',
    describeRoute({
      operationId: 'SimulationController_getConcurrency',
      summary: 'Get Simulation Concurrency',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SimulationConcurrencyResponseSchema)),
            },
          },
        },
      },
      tags: ['Simulations'],
      security: [{ bearer: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eval/simulation/:id',
    describeRoute({
      operationId: 'SimulationController_findOne',
      summary: 'Get Simulation',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SimulationSchema)) },
          },
        },
      },
      tags: ['Simulations'],
      security: [{ bearer: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/eval/simulation/:id',
    describeRoute({
      operationId: 'SimulationController_remove',
      summary: 'Delete Simulation',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SimulationSchema)) },
          },
        },
      },
      tags: ['Simulations'],
      security: [{ bearer: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/eval/simulation/:id',
    describeRoute({
      operationId: 'SimulationController_update',
      summary: 'Update Simulation',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SimulationSchema)) },
          },
        },
      },
      tags: ['Simulations'],
      security: [{ bearer: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator('json', toStandardSchemaV1(UpdateSimulationDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eval',
    describeRoute({
      operationId: 'EvalController_getPaginated',
      summary: 'List Evals',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(EvalPaginatedResponseSchema)),
            },
          },
        },
        '403': { description: 'Forbidden' },
      },
      tags: ['Eval'],
      security: [{ bearer: [] }],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          id: Type.Optional(Type.String()),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sortOrder: Type.Optional(Type.Union([Type.Literal('ASC'), Type.Literal('DESC')])),
          sortBy: Type.Optional(
            Type.Union([Type.Literal('createdAt'), Type.Literal('duration'), Type.Literal('cost')]),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                    (value) => Number.isFinite(Number(value)),
                    () => 'must be a finite number',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          createdAtGt: Type.Optional(Type.String({ format: 'date-time' })),
          createdAtLt: Type.Optional(Type.String({ format: 'date-time' })),
          createdAtGe: Type.Optional(Type.String({ format: 'date-time' })),
          createdAtLe: Type.Optional(Type.String({ format: 'date-time' })),
          updatedAtGt: Type.Optional(Type.String({ format: 'date-time' })),
          updatedAtLt: Type.Optional(Type.String({ format: 'date-time' })),
          updatedAtGe: Type.Optional(Type.String({ format: 'date-time' })),
          updatedAtLe: Type.Optional(Type.String({ format: 'date-time' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eval',
    describeRoute({
      operationId: 'EvalController_create',
      summary: 'Create Eval',
      responses: {
        '201': {
          description: '',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(EvalSchema)) } },
        },
        '403': { description: 'Forbidden' },
      },
      tags: ['Eval'],
      security: [{ bearer: [] }],
    }),
    validator('json', toStandardSchemaV1(CreateEvalDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eval/:id',
    describeRoute({
      operationId: 'EvalController_get',
      summary: 'Get Eval',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(EvalSchema)) } },
        },
        '403': { description: 'Forbidden' },
      },
      tags: ['Eval'],
      security: [{ bearer: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/eval/:id',
    describeRoute({
      operationId: 'EvalController_remove',
      summary: 'Delete Eval',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(EvalSchema)) } },
        },
        '403': { description: 'Forbidden' },
      },
      tags: ['Eval'],
      security: [{ bearer: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/eval/:id',
    describeRoute({
      operationId: 'EvalController_update',
      summary: 'Update Eval',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(EvalSchema)) } },
        },
        '403': { description: 'Forbidden' },
      },
      tags: ['Eval'],
      security: [{ bearer: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator('json', toStandardSchemaV1(UpdateEvalDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eval/run/:id',
    describeRoute({
      operationId: 'EvalController_getRun',
      summary: 'Get Eval Run',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(EvalRunSchema)) } },
        },
        '403': { description: 'Forbidden' },
      },
      tags: ['Eval'],
      security: [{ bearer: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/eval/run/:id',
    describeRoute({
      operationId: 'EvalController_removeRun',
      summary: 'Delete Eval Run',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(EvalRunSchema)) } },
        },
        '403': { description: 'Forbidden' },
      },
      tags: ['Eval'],
      security: [{ bearer: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eval/run',
    describeRoute({
      operationId: 'EvalController_getRunsPaginated',
      summary: 'List Eval Runs',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(EvalRunPaginatedResponseSchema)),
            },
          },
        },
        '403': { description: 'Forbidden' },
      },
      tags: ['Eval'],
      security: [{ bearer: [] }],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          sortBy: Type.Optional(Type.Literal('createdAt')),
          search: Type.Optional(Type.String({ maxLength: 256 })),
          id: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                    (value) => Number.isFinite(Number(value)),
                    () => 'must be a finite number',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          createdAtGt: Type.Optional(Type.String({ format: 'date-time' })),
          createdAtLt: Type.Optional(Type.String({ format: 'date-time' })),
          createdAtGe: Type.Optional(Type.String({ format: 'date-time' })),
          createdAtLe: Type.Optional(Type.String({ format: 'date-time' })),
          updatedAtGt: Type.Optional(Type.String({ format: 'date-time' })),
          updatedAtLt: Type.Optional(Type.String({ format: 'date-time' })),
          updatedAtGe: Type.Optional(Type.String({ format: 'date-time' })),
          updatedAtLe: Type.Optional(Type.String({ format: 'date-time' })),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sortOrder: Type.Optional(Type.Union([Type.Literal('ASC'), Type.Literal('DESC')])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eval/run',
    describeRoute({
      operationId: 'EvalController_run',
      summary: 'Create Eval Run',
      responses: {
        '201': {
          description: '',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
        },
        '403': { description: 'Forbidden' },
      },
      tags: ['Eval'],
      security: [{ bearer: [] }],
    }),
    validator('json', toStandardSchemaV1(CreateEvalRunDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
