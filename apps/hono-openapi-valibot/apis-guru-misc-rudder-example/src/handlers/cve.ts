import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
                v.object({
                  action: v.pipe(v.literal('getAllCve'), v.description('The id of the action')),
                  data: v.object({ CVEs: v.array(CveDetailsSchema) }),
                  result: v.pipe(
                    v.picklist(['success', 'error']),
                    v.description('Result of the request'),
                  ),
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
                v.object({
                  action: v.pipe(v.literal('checkCVE'), v.description('The id of the action')),
                  data: v.object({ cveChecks: v.array(CveCheckSchema) }),
                  result: v.pipe(
                    v.picklist(['success', 'error']),
                    v.description('Result of the request'),
                  ),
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
                v.object({
                  action: v.pipe(
                    v.literal('getCVECheckConfiguration'),
                    v.description('The id of the action'),
                  ),
                  data: v.partial(
                    v.object({
                      apiKey: v.pipe(
                        v.string(),
                        v.description('Token used by to contact the API to check CVE'),
                      ),
                      url: v.pipe(
                        v.string(),
                        v.description('Url used to check CVE'),
                        v.metadata({ examples: ['https://api.rudder.io/cve/v1/'] }),
                      ),
                    }),
                  ),
                  result: v.pipe(
                    v.picklist(['success', 'error']),
                    v.description('Result of the request'),
                  ),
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
                v.object({
                  action: v.pipe(
                    v.literal('updateCVECheckConfiguration'),
                    v.description('The id of the action'),
                  ),
                  data: v.partial(
                    v.object({
                      apiKey: v.pipe(
                        v.string(),
                        v.description('Token used by to contact the API to check CVE'),
                      ),
                      url: v.pipe(
                        v.string(),
                        v.description('Url used to check CVE'),
                        v.metadata({ examples: ['https://api.rudder.io/cve/v1/'] }),
                      ),
                    }),
                  ),
                  result: v.pipe(
                    v.picklist(['success', 'error']),
                    v.description('Result of the request'),
                  ),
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
      v.pipe(
        v.partial(
          v.object({
            apiKey: v.pipe(
              v.string(),
              v.description('Token used by to contact the API to check CVE'),
            ),
            url: v.pipe(
              v.string(),
              v.description('Url used to check CVE'),
              v.metadata({ examples: ['https://api.rudder.io/cve/v1/'] }),
            ),
          }),
        ),
        v.description('CVE check config'),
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
                v.object({
                  action: v.pipe(
                    v.literal('getLastCVECheck'),
                    v.description('The id of the action'),
                  ),
                  data: v.object({ CVEChecks: v.array(CveCheckSchema) }),
                  result: v.pipe(
                    v.picklist(['success', 'error']),
                    v.description('Result of the request'),
                  ),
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
                v.object({
                  action: v.pipe(v.literal('getCVEList'), v.description('The id of the action')),
                  data: v.object({ CVEs: v.array(CveDetailsSchema) }),
                  result: v.pipe(
                    v.picklist(['success', 'error']),
                    v.description('Result of the request'),
                  ),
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
      v.pipe(
        v.partial(
          v.object({
            cveIds: v.array(
              v.pipe(
                v.string(),
                v.description('CVE id'),
                v.metadata({ examples: ['CVE-2019-5953'] }),
              ),
            ),
          }),
        ),
        v.description('cveList'),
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
                v.object({
                  action: v.pipe(v.literal('updateCVE'), v.description('The id of the action')),
                  data: v.object({
                    CVEs: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.metadata({ examples: [12345] }),
                    ),
                  }),
                  result: v.pipe(
                    v.picklist(['success', 'error']),
                    v.description('Result of the request'),
                  ),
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
      v.pipe(
        v.partial(
          v.object({
            url: v.pipe(
              v.string(),
              v.description('Url used to update CVE, will default to one set in config'),
              v.metadata({ examples: ['https://nvd.nist.gov/feeds/json/cve/1.1'] }),
            ),
            years: v.array(
              v.pipe(
                v.string(),
                v.description('Year of the CVE archive to download'),
                v.metadata({ examples: ['2019'] }),
              ),
            ),
          }),
        ),
        v.description('CVE update config'),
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
                v.object({
                  action: v.pipe(v.literal('readCVEfromFS'), v.description('The id of the action')),
                  data: v.object({
                    CVEs: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.metadata({ examples: [12345] }),
                    ),
                  }),
                  result: v.pipe(
                    v.picklist(['success', 'error']),
                    v.description('Result of the request'),
                  ),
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
