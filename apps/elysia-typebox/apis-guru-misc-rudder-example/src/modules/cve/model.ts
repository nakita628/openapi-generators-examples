import { t, type UnwrapSchema } from 'elysia'
import { CveCheckSchema, CveDetailsSchema } from '../../components/schemas'

export const CveModel = {
  getAllCveResponse200: t.Object({
    action: t.Literal('getAllCve', { description: 'The id of the action' }),
    data: t.Object({ CVEs: t.Array(CveDetailsSchema) }),
    result: t.UnionEnum(['success', 'error'], {
      description: 'Result of the request',
      default: undefined,
    }),
  }),
  checkCVEResponse200: t.Object({
    action: t.Literal('checkCVE', { description: 'The id of the action' }),
    data: t.Object({ cveChecks: t.Array(CveCheckSchema) }),
    result: t.UnionEnum(['success', 'error'], {
      description: 'Result of the request',
      default: undefined,
    }),
  }),
  getCVECheckConfigurationResponse200: t.Object({
    action: t.Literal('getCVECheckConfiguration', { description: 'The id of the action' }),
    data: t.Object({
      apiKey: t.Optional(
        t.String({ description: 'Token used by to contact the API to check CVE' }),
      ),
      url: t.Optional(
        t.String({
          example: 'https://api.rudder.io/cve/v1/',
          description: 'Url used to check CVE',
        }),
      ),
    }),
    result: t.UnionEnum(['success', 'error'], {
      description: 'Result of the request',
      default: undefined,
    }),
  }),
  updateCVECheckConfigurationBody: t.Object(
    {
      apiKey: t.Optional(
        t.String({ description: 'Token used by to contact the API to check CVE' }),
      ),
      url: t.Optional(
        t.String({
          example: 'https://api.rudder.io/cve/v1/',
          description: 'Url used to check CVE',
        }),
      ),
    },
    { description: 'CVE check config' },
  ),
  updateCVECheckConfigurationResponse200: t.Object({
    action: t.Literal('updateCVECheckConfiguration', { description: 'The id of the action' }),
    data: t.Object({
      apiKey: t.Optional(
        t.String({ description: 'Token used by to contact the API to check CVE' }),
      ),
      url: t.Optional(
        t.String({
          example: 'https://api.rudder.io/cve/v1/',
          description: 'Url used to check CVE',
        }),
      ),
    }),
    result: t.UnionEnum(['success', 'error'], {
      description: 'Result of the request',
      default: undefined,
    }),
  }),
  getLastCVECheckResponse200: t.Object({
    action: t.Literal('getLastCVECheck', { description: 'The id of the action' }),
    data: t.Object({ CVEChecks: t.Array(CveCheckSchema) }),
    result: t.UnionEnum(['success', 'error'], {
      description: 'Result of the request',
      default: undefined,
    }),
  }),
  getCVEListBody: t.Object(
    { cveIds: t.Optional(t.Array(t.String({ example: 'CVE-2019-5953', description: 'CVE id' }))) },
    { description: 'cveList' },
  ),
  getCVEListResponse200: t.Object({
    action: t.Literal('getCVEList', { description: 'The id of the action' }),
    data: t.Object({ CVEs: t.Array(CveDetailsSchema) }),
    result: t.UnionEnum(['success', 'error'], {
      description: 'Result of the request',
      default: undefined,
    }),
  }),
  updateCVEBody: t.Object(
    {
      url: t.Optional(
        t.String({
          example: 'https://nvd.nist.gov/feeds/json/cve/1.1',
          description: 'Url used to update CVE, will default to one set in config',
        }),
      ),
      years: t.Optional(
        t.Array(t.String({ example: '2019', description: 'Year of the CVE archive to download' })),
      ),
    },
    { description: 'CVE update config' },
  ),
  updateCVEResponse200: t.Object({
    action: t.Literal('updateCVE', { description: 'The id of the action' }),
    data: t.Object({ CVEs: t.Integer({ maximum: 9007199254740991, example: 12345 }) }),
    result: t.UnionEnum(['success', 'error'], {
      description: 'Result of the request',
      default: undefined,
    }),
  }),
  readCVEfromFSResponse200: t.Object({
    action: t.Literal('readCVEfromFS', { description: 'The id of the action' }),
    data: t.Object({ CVEs: t.Integer({ maximum: 9007199254740991, example: 12345 }) }),
    result: t.UnionEnum(['success', 'error'], {
      description: 'Result of the request',
      default: undefined,
    }),
  }),
} as const

export type CveModel = { [k in keyof typeof CveModel]: UnwrapSchema<(typeof CveModel)[k]> }
