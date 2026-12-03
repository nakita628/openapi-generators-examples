import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  SendCommandResultSchema,
  SendCommandRequestSchema,
  BadRequestExceptionSchema,
  InvalidSessionExceptionSchema,
  OccConflictExceptionSchema,
  RateExceededExceptionSchema,
  LimitExceededExceptionSchema,
  CapacityExceededExceptionSchema,
} from '../components'

export const xAmzTargetQldbSessionSendCommandHandler = new Hono().post(
  '/#X-Amz-Target=QLDBSession.SendCommand',
  describeRoute({
    operationId: 'SendCommand',
    description:
      '<p>Sends a command to an Amazon QLDB ledger.</p> <note> <p>Instead of interacting directly with this API, we recommend using the QLDB driver or the QLDB shell to execute data transactions on a ledger.</p> <ul> <li> <p>If you are working with an AWS SDK, use the QLDB driver. The driver provides a high-level abstraction layer above this <i>QLDB Session</i> data plane and manages <code>SendCommand</code> API calls for you. For information and a list of supported programming languages, see <a href="https://docs.aws.amazon.com/qldb/latest/developerguide/getting-started-driver.html">Getting started with the driver</a> in the <i>Amazon QLDB Developer Guide</i>.</p> </li> <li> <p>If you are working with the AWS Command Line Interface (AWS CLI), use the QLDB shell. The shell is a command line interface that uses the QLDB driver to interact with a ledger. For information, see <a href="https://docs.aws.amazon.com/qldb/latest/developerguide/data-shell.html">Accessing Amazon QLDB using the QLDB shell</a>.</p> </li> </ul> </note>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(SendCommandResultSchema) } },
      },
      '480': {
        description: 'BadRequestException',
        content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
      },
      '481': {
        description: 'InvalidSessionException',
        content: { 'application/json': { schema: resolver(InvalidSessionExceptionSchema) } },
      },
      '482': {
        description: 'OccConflictException',
        content: { 'application/json': { schema: resolver(OccConflictExceptionSchema) } },
      },
      '483': {
        description: 'RateExceededException',
        content: { 'application/json': { schema: resolver(RateExceededExceptionSchema) } },
      },
      '484': {
        description: 'LimitExceededException',
        content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
      },
      '485': {
        description: 'CapacityExceededException',
        content: { 'application/json': { schema: resolver(CapacityExceededExceptionSchema) } },
      },
    },
  }),
  validator(
    'header',
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('QLDBSession.SendCommand'),
    }),
  ),
  validator('json', SendCommandRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
