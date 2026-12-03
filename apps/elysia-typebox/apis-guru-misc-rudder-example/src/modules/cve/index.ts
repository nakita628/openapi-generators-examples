import { Elysia } from 'elysia'
import { CveCheckSchema, CveDetailsSchema } from '../../components/schemas'
import { CveModel } from './model'

export const cve = new Elysia()
  .model({ CveCheck: CveCheckSchema, CveDetails: CveDetailsSchema })
  .get('/cve', () => { throw new Error('Not implemented') }, {
    response: { 200: CveModel.getAllCveResponse200 },
    detail: {
      tags: ['🧩 CVE'],
      summary: 'Get all CVE details',
      description: 'Get all CVE details',
      operationId: 'getAllCve',
    },
  })
  .post('/cve/check', () => { throw new Error('Not implemented') }, {
    response: { 200: CveModel.checkCVEResponse200 },
    detail: {
      tags: ['🧩 CVE'],
      summary: 'Trigger a CVE check',
      description: 'Trigger a CVE check',
      operationId: 'checkCVE',
    },
  })
  .get('/cve/check/config', () => { throw new Error('Not implemented') }, {
    response: { 200: CveModel.getCVECheckConfigurationResponse200 },
    detail: {
      tags: ['🧩 CVE'],
      summary: 'Get CVE check config',
      description: 'Get CVE check config',
      operationId: 'getCVECheckConfiguration',
    },
  })
  .post('/cve/check/config', ({ body }) => { throw new Error('Not implemented') }, {
    body: CveModel.updateCVECheckConfigurationBody,
    response: { 200: CveModel.updateCVECheckConfigurationResponse200 },
    detail: {
      tags: ['🧩 CVE'],
      summary: 'Update cve check config',
      description: 'Update cve check config',
      operationId: 'updateCVECheckConfiguration',
    },
  })
  .get('/cve/check/last', () => { throw new Error('Not implemented') }, {
    response: { 200: CveModel.getLastCVECheckResponse200 },
    detail: {
      tags: ['🧩 CVE'],
      summary: 'Get last CVE check result',
      description: 'Get last CVE check result',
      operationId: 'getLastCVECheck',
    },
  })
  .post('/cve/list', ({ body }) => { throw new Error('Not implemented') }, {
    body: CveModel.getCVEListBody,
    response: { 200: CveModel.getCVEListResponse200 },
    detail: {
      tags: ['🧩 CVE'],
      summary: 'Get a list of CVE details',
      description: 'Get CVE details, from a list passed as parameter',
      operationId: 'getCVEList',
    },
  })
  .post('/cve/update', ({ body }) => { throw new Error('Not implemented') }, {
    body: CveModel.updateCVEBody,
    response: { 200: CveModel.updateCVEResponse200 },
    detail: {
      tags: ['🧩 CVE'],
      summary: 'Update CVE database from remote source',
      description: 'Update CVE database from remote source',
      operationId: 'updateCVE',
    },
  })
  .post('/cve/update/fs', () => { throw new Error('Not implemented') }, {
    response: { 200: CveModel.readCVEfromFSResponse200 },
    detail: {
      tags: ['🧩 CVE'],
      summary: 'Update CVE database from file system',
      description: 'Update CVE database from file system',
      operationId: 'readCVEfromFS',
    },
  })
