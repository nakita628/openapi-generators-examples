import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
                z.object({
                  action: z.literal('getAllCve').meta({ description: 'The id of the action' }),
                  data: z.object({ CVEs: z.array(CveDetailsSchema) }),
                  result: z
                    .enum(['success', 'error'])
                    .meta({ description: 'Result of the request' }),
                }),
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
                z.object({
                  action: z.literal('checkCVE').meta({ description: 'The id of the action' }),
                  data: z.object({ cveChecks: z.array(CveCheckSchema) }),
                  result: z
                    .enum(['success', 'error'])
                    .meta({ description: 'Result of the request' }),
                }),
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
                z.object({
                  action: z
                    .literal('getCVECheckConfiguration')
                    .meta({ description: 'The id of the action' }),
                  data: z.object({
                    apiKey: z
                      .string()
                      .meta({ description: 'Token used by to contact the API to check CVE' })
                      .exactOptional(),
                    url: z
                      .string()
                      .meta({
                        description: 'Url used to check CVE',
                        examples: ['https://api.rudder.io/cve/v1/'],
                      })
                      .exactOptional(),
                  }),
                  result: z
                    .enum(['success', 'error'])
                    .meta({ description: 'Result of the request' }),
                }),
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
                z.object({
                  action: z
                    .literal('updateCVECheckConfiguration')
                    .meta({ description: 'The id of the action' }),
                  data: z.object({
                    apiKey: z
                      .string()
                      .meta({ description: 'Token used by to contact the API to check CVE' })
                      .exactOptional(),
                    url: z
                      .string()
                      .meta({
                        description: 'Url used to check CVE',
                        examples: ['https://api.rudder.io/cve/v1/'],
                      })
                      .exactOptional(),
                  }),
                  result: z
                    .enum(['success', 'error'])
                    .meta({ description: 'Result of the request' }),
                }),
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
      z
        .object({
          apiKey: z
            .string()
            .meta({ description: 'Token used by to contact the API to check CVE' })
            .exactOptional(),
          url: z
            .string()
            .meta({
              description: 'Url used to check CVE',
              examples: ['https://api.rudder.io/cve/v1/'],
            })
            .exactOptional(),
        })
        .meta({ description: 'CVE check config' }),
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
                z.object({
                  action: z
                    .literal('getLastCVECheck')
                    .meta({ description: 'The id of the action' }),
                  data: z.object({ CVEChecks: z.array(CveCheckSchema) }),
                  result: z
                    .enum(['success', 'error'])
                    .meta({ description: 'Result of the request' }),
                }),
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
                z.object({
                  action: z.literal('getCVEList').meta({ description: 'The id of the action' }),
                  data: z.object({ CVEs: z.array(CveDetailsSchema) }),
                  result: z
                    .enum(['success', 'error'])
                    .meta({ description: 'Result of the request' }),
                }),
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
      z
        .object({
          cveIds: z
            .array(z.string().meta({ description: 'CVE id', examples: ['CVE-2019-5953'] }))
            .exactOptional(),
        })
        .meta({ description: 'cveList' }),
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
                z.object({
                  action: z.literal('updateCVE').meta({ description: 'The id of the action' }),
                  data: z.object({ CVEs: z.int().meta({ examples: [12345] }) }),
                  result: z
                    .enum(['success', 'error'])
                    .meta({ description: 'Result of the request' }),
                }),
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
      z
        .object({
          url: z
            .string()
            .meta({
              description: 'Url used to update CVE, will default to one set in config',
              examples: ['https://nvd.nist.gov/feeds/json/cve/1.1'],
            })
            .exactOptional(),
          years: z
            .array(
              z
                .string()
                .meta({ description: 'Year of the CVE archive to download', examples: ['2019'] }),
            )
            .exactOptional(),
        })
        .meta({ description: 'CVE update config' }),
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
                z.object({
                  action: z.literal('readCVEfromFS').meta({ description: 'The id of the action' }),
                  data: z.object({ CVEs: z.int().meta({ examples: [12345] }) }),
                  result: z
                    .enum(['success', 'error'])
                    .meta({ description: 'Result of the request' }),
                }),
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
