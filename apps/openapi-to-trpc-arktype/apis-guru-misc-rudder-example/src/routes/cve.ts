import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CveCheckSchema, CveDetailsSchema } from '../components'

const t = initTRPC.create()

export const cveRouter = t.router({
  getCve: t.procedure
    .output(
      type({
        action: type("'getAllCve'").describe('The id of the action'),
        data: type({ CVEs: type(CveDetailsSchema).array() }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCveCheck: t.procedure
    .output(
      type({
        action: type("'checkCVE'").describe('The id of the action'),
        data: type({ cveChecks: type(CveCheckSchema).array() }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCveCheckConfig: t.procedure
    .output(
      type({
        action: type("'getCVECheckConfiguration'").describe('The id of the action'),
        data: type({
          'apiKey?': type('string').describe('Token used by to contact the API to check CVE'),
          'url?': type('string').describe('Url used to check CVE'),
        }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCveCheckConfig: t.procedure
    .input(
      type({
        'apiKey?': type('string').describe('Token used by to contact the API to check CVE'),
        'url?': type('string').describe('Url used to check CVE'),
      }).describe('CVE check config'),
    )
    .output(
      type({
        action: type("'updateCVECheckConfiguration'").describe('The id of the action'),
        data: type({
          'apiKey?': type('string').describe('Token used by to contact the API to check CVE'),
          'url?': type('string').describe('Url used to check CVE'),
        }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCveCheckLast: t.procedure
    .output(
      type({
        action: type("'getLastCVECheck'").describe('The id of the action'),
        data: type({ CVEChecks: type(CveCheckSchema).array() }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCveList: t.procedure
    .input(type({ 'cveIds?': type(type('string').describe('CVE id')).array() }).describe('cveList'))
    .output(
      type({
        action: type("'getCVEList'").describe('The id of the action'),
        data: type({ CVEs: type(CveDetailsSchema).array() }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCveUpdate: t.procedure
    .input(
      type({
        'url?': type('string').describe(
          'Url used to update CVE, will default to one set in config',
        ),
        'years?': type(type('string').describe('Year of the CVE archive to download')).array(),
      }).describe('CVE update config'),
    )
    .output(
      type({
        action: type("'updateCVE'").describe('The id of the action'),
        data: type({ CVEs: 'number.integer' }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCveUpdateFs: t.procedure
    .output(
      type({
        action: type("'readCVEfromFS'").describe('The id of the action'),
        data: type({ CVEs: 'number.integer' }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
