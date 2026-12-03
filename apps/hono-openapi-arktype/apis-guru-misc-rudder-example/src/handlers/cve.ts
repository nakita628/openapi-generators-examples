import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
                type({
                  action: type("'getAllCve'").describe('The id of the action'),
                  data: type({ CVEs: type(CveDetailsSchema).array() }),
                  result: type("'success' | 'error'").describe('Result of the request'),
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
                type({
                  action: type("'checkCVE'").describe('The id of the action'),
                  data: type({ cveChecks: type(CveCheckSchema).array() }),
                  result: type("'success' | 'error'").describe('Result of the request'),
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
                type({
                  action: type("'getCVECheckConfiguration'").describe('The id of the action'),
                  data: type({
                    'apiKey?': type('string').describe(
                      'Token used by to contact the API to check CVE',
                    ),
                    'url?': type('string').describe('Url used to check CVE'),
                  }),
                  result: type("'success' | 'error'").describe('Result of the request'),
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
                type({
                  action: type("'updateCVECheckConfiguration'").describe('The id of the action'),
                  data: type({
                    'apiKey?': type('string').describe(
                      'Token used by to contact the API to check CVE',
                    ),
                    'url?': type('string').describe('Url used to check CVE'),
                  }),
                  result: type("'success' | 'error'").describe('Result of the request'),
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
      type({
        'apiKey?': type('string').describe('Token used by to contact the API to check CVE'),
        'url?': type('string').describe('Url used to check CVE'),
      }).describe('CVE check config'),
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
                type({
                  action: type("'getLastCVECheck'").describe('The id of the action'),
                  data: type({ CVEChecks: type(CveCheckSchema).array() }),
                  result: type("'success' | 'error'").describe('Result of the request'),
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
                type({
                  action: type("'getCVEList'").describe('The id of the action'),
                  data: type({ CVEs: type(CveDetailsSchema).array() }),
                  result: type("'success' | 'error'").describe('Result of the request'),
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
      type({ 'cveIds?': type(type('string').describe('CVE id')).array() }).describe('cveList'),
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
                type({
                  action: type("'updateCVE'").describe('The id of the action'),
                  data: type({ CVEs: 'number.integer' }),
                  result: type("'success' | 'error'").describe('Result of the request'),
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
      type({
        'url?': type('string').describe(
          'Url used to update CVE, will default to one set in config',
        ),
        'years?': type(type('string').describe('Year of the CVE archive to download')).array(),
      }).describe('CVE update config'),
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
                type({
                  action: type("'readCVEfromFS'").describe('The id of the action'),
                  data: type({ CVEs: 'number.integer' }),
                  result: type("'success' | 'error'").describe('Result of the request'),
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
