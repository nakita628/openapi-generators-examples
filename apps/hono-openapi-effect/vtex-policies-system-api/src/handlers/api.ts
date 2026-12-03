import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'
import {
  EvaluatePolicyRequestSchema,
  PolicyActionGetResponseSchema,
  PolicyGetResponseSchema,
  PolicySaveRequestSchema,
} from '../components'

export const apiHandler = new Hono()
  .post(
    '/api/policy-engine/evaluate',
    describeRoute({
      deprecated: false,
      description:
        'This endpoint consults all policies and checks the ones that satisfy the request body’s conditions.',
      operationId: 'Policy_Evaluate',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(PolicyActionGetResponseSchema).annotate({
                    jsonSchemaExamples: [
                      [
                        {
                          id: 'SendSlackMessage',
                          metadata: {
                            alertDescription:
                              'Avoid selling products from Berenice with a discount greater than 70%.',
                            channel: 'C01NJFF35R6',
                            relatedUsers: ['URUNDC2NB'],
                          },
                        },
                      ],
                    ],
                  }),
                ),
              ),
            },
          },
          description: '',
          headers: {},
        },
      },
      summary: 'Evaluate Policies',
      tags: ['Policy'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(EvaluatePolicyRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/policy-engine/policies',
    describeRoute({
      description:
        'Retrieves a list of all policies in the account and general information of each policy.',
      operationId: 'Policy_List',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(PolicyGetResponseSchema).annotate({
                    jsonSchemaExamples: [
                      [
                        {
                          description: 'TesteMarcosPromotionsAlert',
                          id: 'pa_test_001',
                          name: 'TestAlarmBerenice',
                          statements: [
                            {
                              actions: [
                                {
                                  id: 'SendSlackMessage',
                                  metadata: {
                                    alertDescription:
                                      'Avoid selling products from Berenice with a discount greater than 70%.',
                                    channel: 'C01NJFF35R6',
                                    relatedUsers: ['URUNDC2NB'],
                                  },
                                },
                              ],
                              condition: {
                                conditions: [
                                  {
                                    conditions: [],
                                    key: 'brandId',
                                    operation: 'stringEquals',
                                    values: ['2000001'],
                                  },
                                  {
                                    conditions: [],
                                    key: 'discountPercentage',
                                    operation: 'numericGreaterThan',
                                    values: ['70.00'],
                                  },
                                ],
                                operation: 'and',
                              },
                              effect: 'Allow',
                              resource:
                                'vrn:vtex.promotions-alert:aws-us-east-1:kamila:master:/_v/promotions_alert',
                            },
                          ],
                        },
                      ],
                    ],
                  }),
                ),
              ),
            },
          },
          description: '',
          headers: {},
        },
      },
      summary: 'Get Policy List',
      tags: ['Policy'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/policy-engine/policies/:id',
    describeRoute({
      description: 'Retrieves general information of a policy by its ID.',
      operationId: 'Policy_Get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(PolicyGetResponseSchema).annotate({
                    jsonSchemaExamples: [
                      [
                        {
                          description: 'TesteMarcosPromotionsAlert',
                          id: 'pa_test_001',
                          name: 'TestAlarmBerenice',
                          statements: [
                            {
                              actions: [
                                {
                                  id: 'SendSlackMessage',
                                  metadata: {
                                    alertDescription:
                                      'Avoid selling products from Berenice with a discount greater than 70%.',
                                    channel: 'C01NJFF35R6',
                                    relatedUsers: ['URUNDC2NB'],
                                  },
                                },
                              ],
                              condition: {
                                conditions: [
                                  {
                                    conditions: [],
                                    key: 'brandId',
                                    operation: 'stringEquals',
                                    values: ['2000001'],
                                  },
                                  {
                                    conditions: [],
                                    key: 'discountPercentage',
                                    operation: 'numericGreaterThan',
                                    values: ['70.00'],
                                  },
                                ],
                                operation: 'and',
                              },
                              effect: 'Allow',
                              resource:
                                'vrn:vtex.promotions-alert:aws-us-east-1:kamila:master:/_v/promotions_alert',
                            },
                          ],
                        },
                      ],
                    ],
                  }),
                ),
              ),
            },
          },
          description: '',
          headers: {},
        },
      },
      summary: 'Get Policy by ID',
      tags: ['Policy'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('pa_test_001'))),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/policy-engine/policies/:id',
    describeRoute({
      deprecated: false,
      description: 'Updates an existing policy at your account.',
      responses: {
        '200': {
          content: {
            'application/octet-stream': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(PolicyGetResponseSchema).annotate({
                    jsonSchemaExamples: [
                      [
                        {
                          description: 'TesteMarcosPromotionsAlert',
                          id: 'pa_test_001',
                          name: 'TestAlarmBerenice',
                          statements: [
                            {
                              actions: [
                                {
                                  id: 'SendSlackMessage',
                                  metadata: {
                                    alertDescription:
                                      'Avoid selling products from Berenice with a discount greater than 40%.',
                                    channel: 'C01NJFF35R6',
                                    relatedUsers: ['URUNDC2NB'],
                                  },
                                },
                              ],
                              condition: {
                                conditions: [
                                  {
                                    conditions: [],
                                    key: 'brandId',
                                    operation: 'stringEquals',
                                    values: ['2000001'],
                                  },
                                  {
                                    conditions: [],
                                    key: 'discountPercentage',
                                    operation: 'numericGreaterThan',
                                    values: ['40.00'],
                                  },
                                ],
                                operation: 'and',
                              },
                              effect: 'Allow',
                              resource:
                                'vrn:vtex.promotions-alert:aws-us-east-1:kamila:master:/_v/promotions_alert',
                            },
                          ],
                        },
                      ],
                    ],
                  }),
                ),
              ),
            },
          },
          description: '',
          headers: {},
        },
      },
      summary: 'Update Policy',
      tags: ['Policy'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('pa_test_001'))),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(PolicySaveRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/policy-engine/policies/:id',
    describeRoute({
      description: 'Creates a new policy from scratch.',
      operationId: 'Policy_CreateOrUpdate',
      responses: {
        '200': {
          content: {
            'application/octet-stream': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(PolicyGetResponseSchema).annotate({
                    jsonSchemaExamples: [
                      [
                        {
                          description: 'TesteMarcosPromotionsAlert',
                          id: 'pa_test_001',
                          name: 'TestAlarmBerenice',
                          statements: [
                            {
                              actions: [
                                {
                                  id: 'SendSlackMessage',
                                  metadata: {
                                    alertDescription:
                                      'Avoid selling products from Berenice with a discount greater than 70%.',
                                    channel: 'C01NJFF35R6',
                                    relatedUsers: ['URUNDC2NB'],
                                  },
                                },
                              ],
                              condition: {
                                conditions: [
                                  {
                                    conditions: [],
                                    key: 'brandId',
                                    operation: 'stringEquals',
                                    values: ['2000001'],
                                  },
                                  {
                                    conditions: [],
                                    key: 'discountPercentage',
                                    operation: 'numericGreaterThan',
                                    values: ['70.00'],
                                  },
                                ],
                                operation: 'and',
                              },
                              resource:
                                'vrn:vtex.promotions-alert:aws-us-east-1:kamila:master:/_v/promotions_alert',
                            },
                          ],
                        },
                      ],
                    ],
                  }),
                ),
              ),
            },
          },
          description: '',
          headers: {},
        },
      },
      summary: 'Create Policy',
      tags: ['Policy'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('pa_test_001'))),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(PolicySaveRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/policy-engine/policies/:id',
    describeRoute({
      deprecated: false,
      description: 'Deletes a specific policy of the account by its ID.',
      operationId: 'Policy_Delete',
      responses: { '200': { description: '200 OK' } },
      summary: 'Delete Policy by ID',
      tags: ['Policy'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('pa_test_001'))),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
