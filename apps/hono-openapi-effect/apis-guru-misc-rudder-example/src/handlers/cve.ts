import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { CveCheckSchema, CveDetailsSchema } from '../components'

export const cveHandler = new Hono()
  .get(
    '/cve',
    describeRoute({
      description: 'Get all CVE details',
      operationId: 'getAllCve',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    action: Schema.Literal('getAllCve').annotate({
                      description: 'The id of the action',
                    }),
                    data: Schema.Struct({ CVEs: Schema.Array(CveDetailsSchema) }),
                    result: Schema.Literals(['success', 'error']).annotate({
                      description: 'Result of the request',
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'CVE check result',
        },
      },
      summary: 'Get all CVE details',
      tags: ['🧩 CVE'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cve/check',
    describeRoute({
      description: 'Trigger a CVE check',
      operationId: 'checkCVE',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    action: Schema.Literal('checkCVE').annotate({
                      description: 'The id of the action',
                    }),
                    data: Schema.Struct({ cveChecks: Schema.Array(CveCheckSchema) }),
                    result: Schema.Literals(['success', 'error']).annotate({
                      description: 'Result of the request',
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'CVE check result',
        },
      },
      summary: 'Trigger a CVE check',
      tags: ['🧩 CVE'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cve/check/config',
    describeRoute({
      description: 'Get CVE check config',
      operationId: 'getCVECheckConfiguration',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    action: Schema.Literal('getCVECheckConfiguration').annotate({
                      description: 'The id of the action',
                    }),
                    data: Schema.Struct({
                      apiKey: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'Token used by to contact the API to check CVE',
                        }),
                      ),
                      url: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'Url used to check CVE',
                          jsonSchemaExamples: ['https://api.rudder.io/cve/v1/'],
                        }),
                      ),
                    }),
                    result: Schema.Literals(['success', 'error']).annotate({
                      description: 'Result of the request',
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'CVE check config',
        },
      },
      summary: 'Get CVE check config',
      tags: ['🧩 CVE'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cve/check/config',
    describeRoute({
      description: 'Update cve check config',
      operationId: 'updateCVECheckConfiguration',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    action: Schema.Literal('updateCVECheckConfiguration').annotate({
                      description: 'The id of the action',
                    }),
                    data: Schema.Struct({
                      apiKey: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'Token used by to contact the API to check CVE',
                        }),
                      ),
                      url: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'Url used to check CVE',
                          jsonSchemaExamples: ['https://api.rudder.io/cve/v1/'],
                        }),
                      ),
                    }),
                    result: Schema.Literals(['success', 'error']).annotate({
                      description: 'Result of the request',
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'new CVE check config',
        },
      },
      summary: 'Update cve check config',
      tags: ['🧩 CVE'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiKey: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Token used by to contact the API to check CVE',
            }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Url used to check CVE',
              jsonSchemaExamples: ['https://api.rudder.io/cve/v1/'],
            }),
          ),
        }).annotate({ description: 'CVE check config' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cve/check/last',
    describeRoute({
      description: 'Get last CVE check result',
      operationId: 'getLastCVECheck',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    action: Schema.Literal('getLastCVECheck').annotate({
                      description: 'The id of the action',
                    }),
                    data: Schema.Struct({ CVEChecks: Schema.Array(CveCheckSchema) }),
                    result: Schema.Literals(['success', 'error']).annotate({
                      description: 'Result of the request',
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'Last CVE check',
        },
      },
      summary: 'Get last CVE check result',
      tags: ['🧩 CVE'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cve/list',
    describeRoute({
      description: 'Get CVE details, from a list passed as parameter',
      operationId: 'getCVEList',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    action: Schema.Literal('getCVEList').annotate({
                      description: 'The id of the action',
                    }),
                    data: Schema.Struct({ CVEs: Schema.Array(CveDetailsSchema) }),
                    result: Schema.Literals(['success', 'error']).annotate({
                      description: 'Result of the request',
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'CVE list',
        },
      },
      summary: 'Get a list of CVE details',
      tags: ['🧩 CVE'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cveIds: Schema.optionalKey(
            Schema.Array(
              Schema.String.annotate({
                description: 'CVE id',
                jsonSchemaExamples: ['CVE-2019-5953'],
              }),
            ),
          ),
        }).annotate({ description: 'cveList' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cve/update/',
    describeRoute({
      description: 'Update CVE database from remote source',
      operationId: 'updateCVE',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    action: Schema.Literal('updateCVE').annotate({
                      description: 'The id of the action',
                    }),
                    data: Schema.Struct({
                      CVEs: Schema.Number.check(Schema.isInt()).annotate({
                        jsonSchemaExamples: [12345],
                      }),
                    }),
                    result: Schema.Literals(['success', 'error']).annotate({
                      description: 'Result of the request',
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'updated CVE count',
        },
      },
      summary: 'Update CVE database from remote source',
      tags: ['🧩 CVE'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Url used to update CVE, will default to one set in config',
              jsonSchemaExamples: ['https://nvd.nist.gov/feeds/json/cve/1.1'],
            }),
          ),
          years: Schema.optionalKey(
            Schema.Array(
              Schema.String.annotate({
                description: 'Year of the CVE archive to download',
                jsonSchemaExamples: ['2019'],
              }),
            ),
          ),
        }).annotate({ description: 'CVE update config' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cve/update/fs',
    describeRoute({
      description: 'Update CVE database from file system',
      operationId: 'readCVEfromFS',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    action: Schema.Literal('readCVEfromFS').annotate({
                      description: 'The id of the action',
                    }),
                    data: Schema.Struct({
                      CVEs: Schema.Number.check(Schema.isInt()).annotate({
                        jsonSchemaExamples: [12345],
                      }),
                    }),
                    result: Schema.Literals(['success', 'error']).annotate({
                      description: 'Result of the request',
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'updated CVE count',
        },
      },
      summary: 'Update CVE database from file system',
      tags: ['🧩 CVE'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
