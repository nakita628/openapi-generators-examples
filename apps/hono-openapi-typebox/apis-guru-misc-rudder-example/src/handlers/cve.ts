import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { CveCheckSchema, CveDetailsSchema } from '../components'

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
                toStandardSchemaV1(
                  Type.Object({
                    action: Type.Literal('getAllCve', { description: 'The id of the action' }),
                    data: Type.Object({ CVEs: Type.Array(CveDetailsSchema) }),
                    result: Type.Union([Type.Literal('success'), Type.Literal('error')], {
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
                toStandardSchemaV1(
                  Type.Object({
                    action: Type.Literal('checkCVE', { description: 'The id of the action' }),
                    data: Type.Object({ cveChecks: Type.Array(CveCheckSchema) }),
                    result: Type.Union([Type.Literal('success'), Type.Literal('error')], {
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
                toStandardSchemaV1(
                  Type.Object({
                    action: Type.Literal('getCVECheckConfiguration', {
                      description: 'The id of the action',
                    }),
                    data: Type.Object({
                      apiKey: Type.Optional(
                        Type.String({
                          description: 'Token used by to contact the API to check CVE',
                        }),
                      ),
                      url: Type.Optional(
                        Type.String({
                          description: 'Url used to check CVE',
                          examples: ['https://api.rudder.io/cve/v1/'],
                        }),
                      ),
                    }),
                    result: Type.Union([Type.Literal('success'), Type.Literal('error')], {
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
                toStandardSchemaV1(
                  Type.Object({
                    action: Type.Literal('updateCVECheckConfiguration', {
                      description: 'The id of the action',
                    }),
                    data: Type.Object({
                      apiKey: Type.Optional(
                        Type.String({
                          description: 'Token used by to contact the API to check CVE',
                        }),
                      ),
                      url: Type.Optional(
                        Type.String({
                          description: 'Url used to check CVE',
                          examples: ['https://api.rudder.io/cve/v1/'],
                        }),
                      ),
                    }),
                    result: Type.Union([Type.Literal('success'), Type.Literal('error')], {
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
      toStandardSchemaV1(
        Type.Object(
          {
            apiKey: Type.Optional(
              Type.String({ description: 'Token used by to contact the API to check CVE' }),
            ),
            url: Type.Optional(
              Type.String({
                description: 'Url used to check CVE',
                examples: ['https://api.rudder.io/cve/v1/'],
              }),
            ),
          },
          { description: 'CVE check config' },
        ),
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
                toStandardSchemaV1(
                  Type.Object({
                    action: Type.Literal('getLastCVECheck', {
                      description: 'The id of the action',
                    }),
                    data: Type.Object({ CVEChecks: Type.Array(CveCheckSchema) }),
                    result: Type.Union([Type.Literal('success'), Type.Literal('error')], {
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
                toStandardSchemaV1(
                  Type.Object({
                    action: Type.Literal('getCVEList', { description: 'The id of the action' }),
                    data: Type.Object({ CVEs: Type.Array(CveDetailsSchema) }),
                    result: Type.Union([Type.Literal('success'), Type.Literal('error')], {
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
      toStandardSchemaV1(
        Type.Object(
          {
            cveIds: Type.Optional(
              Type.Array(Type.String({ description: 'CVE id', examples: ['CVE-2019-5953'] })),
            ),
          },
          { description: 'cveList' },
        ),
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
                toStandardSchemaV1(
                  Type.Object({
                    action: Type.Literal('updateCVE', { description: 'The id of the action' }),
                    data: Type.Object({ CVEs: Type.Integer({ examples: [12345] }) }),
                    result: Type.Union([Type.Literal('success'), Type.Literal('error')], {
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
      toStandardSchemaV1(
        Type.Object(
          {
            url: Type.Optional(
              Type.String({
                description: 'Url used to update CVE, will default to one set in config',
                examples: ['https://nvd.nist.gov/feeds/json/cve/1.1'],
              }),
            ),
            years: Type.Optional(
              Type.Array(
                Type.String({
                  description: 'Year of the CVE archive to download',
                  examples: ['2019'],
                }),
              ),
            ),
          },
          { description: 'CVE update config' },
        ),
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
                toStandardSchemaV1(
                  Type.Object({
                    action: Type.Literal('readCVEfromFS', { description: 'The id of the action' }),
                    data: Type.Object({ CVEs: Type.Integer({ examples: [12345] }) }),
                    result: Type.Union([Type.Literal('success'), Type.Literal('error')], {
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
