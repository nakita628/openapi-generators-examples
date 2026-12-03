import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  MicrosoftGraphBitlockerRecoveryKeyCollectionResponseSchema,
  MicrosoftGraphBitlockerRecoveryKeySchema,
  MicrosoftGraphBitlockerSchema,
  MicrosoftGraphInformationProtectionSchema,
  MicrosoftGraphThreatAssessmentRequestCollectionResponseSchema,
  MicrosoftGraphThreatAssessmentRequestSchema,
  MicrosoftGraphThreatAssessmentResultCollectionResponseSchema,
  MicrosoftGraphThreatAssessmentResultSchema,
} from '../components'

const t = initTRPC.create()

export const informationProtectionRouter = t.router({
  getInformationProtection: t.procedure
    .input(
      type({
        '$select?': type("'bitlocker' | 'threatAssessmentRequests'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'bitlocker' | 'threatAssessmentRequests'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphInformationProtectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchInformationProtection: t.procedure
    .input(MicrosoftGraphInformationProtectionSchema)
    .output(MicrosoftGraphInformationProtectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInformationProtectionBitlocker: t.procedure
    .input(
      type({
        '$select?': type("'id' | 'recoveryKeys'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'recoveryKeys'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphBitlockerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInformationProtectionBitlockerRecoveryKeys: t.procedure
    .input(
      type({
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'createdDateTime' | 'createdDateTime desc' | 'deviceId' | 'deviceId desc' | 'key' | 'key desc' | 'volumeType' | 'volumeType desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type("'id' | 'createdDateTime' | 'deviceId' | 'key' | 'volumeType'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphBitlockerRecoveryKeyCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInformationProtectionBitlockerRecoveryKeysCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInformationProtectionBitlockerRecoveryKeysBitlockerRecoveryKeyId: t.procedure
    .input(
      type({
        'bitlockerRecoveryKey-id': 'string',
        '$select?': type("'id' | 'createdDateTime' | 'deviceId' | 'key' | 'volumeType'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphBitlockerRecoveryKeySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInformationProtectionThreatAssessmentRequests: t.procedure
    .input(
      type({
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'category' | 'category desc' | 'contentType' | 'contentType desc' | 'createdBy' | 'createdBy desc' | 'createdDateTime' | 'createdDateTime desc' | 'expectedAssessment' | 'expectedAssessment desc' | 'requestSource' | 'requestSource desc' | 'status' | 'status desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'category' | 'contentType' | 'createdBy' | 'createdDateTime' | 'expectedAssessment' | 'requestSource' | 'status' | 'results'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'results'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphThreatAssessmentRequestCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInformationProtectionThreatAssessmentRequests: t.procedure
    .input(MicrosoftGraphThreatAssessmentRequestSchema)
    .output(MicrosoftGraphThreatAssessmentRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInformationProtectionThreatAssessmentRequestsCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInformationProtectionThreatAssessmentRequestsThreatAssessmentRequestId: t.procedure
    .input(
      type({
        'threatAssessmentRequest-id': 'string',
        '$select?': type(
          "'id' | 'category' | 'contentType' | 'createdBy' | 'createdDateTime' | 'expectedAssessment' | 'requestSource' | 'status' | 'results'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'results'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphThreatAssessmentRequestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteInformationProtectionThreatAssessmentRequestsThreatAssessmentRequestId: t.procedure
    .input(type({ 'threatAssessmentRequest-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchInformationProtectionThreatAssessmentRequestsThreatAssessmentRequestId: t.procedure
    .input(
      type({
        'threatAssessmentRequest-id': 'string',
        body: MicrosoftGraphThreatAssessmentRequestSchema,
      }),
    )
    .output(MicrosoftGraphThreatAssessmentRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInformationProtectionThreatAssessmentRequestsThreatAssessmentRequestIdResults: t.procedure
    .input(
      type({
        'threatAssessmentRequest-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'createdDateTime' | 'createdDateTime desc' | 'message' | 'message desc' | 'resultType' | 'resultType desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type("'id' | 'createdDateTime' | 'message' | 'resultType'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphThreatAssessmentResultCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInformationProtectionThreatAssessmentRequestsThreatAssessmentRequestIdResults: t.procedure
    .input(
      type({
        'threatAssessmentRequest-id': 'string',
        body: MicrosoftGraphThreatAssessmentResultSchema,
      }),
    )
    .output(MicrosoftGraphThreatAssessmentResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInformationProtectionThreatAssessmentRequestsThreatAssessmentRequestIdResultsCount: t.procedure
    .input(
      type({ 'threatAssessmentRequest-id': 'string', '$search?': 'string', '$filter?': 'string' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInformationProtectionThreatAssessmentRequestsThreatAssessmentRequestIdResultsThreatAssessmentResultId:
    t.procedure
      .input(
        type({
          'threatAssessmentRequest-id': 'string',
          'threatAssessmentResult-id': 'string',
          '$select?': type("'id' | 'createdDateTime' | 'message' | 'resultType'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphThreatAssessmentResultSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteInformationProtectionThreatAssessmentRequestsThreatAssessmentRequestIdResultsThreatAssessmentResultId:
    t.procedure
      .input(
        type({ 'threatAssessmentRequest-id': 'string', 'threatAssessmentResult-id': 'string' }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchInformationProtectionThreatAssessmentRequestsThreatAssessmentRequestIdResultsThreatAssessmentResultId:
    t.procedure
      .input(
        type({
          'threatAssessmentRequest-id': 'string',
          'threatAssessmentResult-id': 'string',
          body: MicrosoftGraphThreatAssessmentResultSchema,
        }),
      )
      .output(MicrosoftGraphThreatAssessmentResultSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
})
