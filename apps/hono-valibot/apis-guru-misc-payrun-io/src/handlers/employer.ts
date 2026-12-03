import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  AEAssessmentSchema,
  CisInstructionSchema,
  CisLineTypeSchema,
  EmployeeSchema,
  EmployerSchema,
  HolidaySchemeSchema,
  NominalCodeSchema,
  PayCodeSchema,
  PayInstructionSchema,
  PayScheduleSchema,
  PensionSchema,
  ReportingInstructionSchema,
  SubContractorSchema,
} from '../components'

export const employerHandler = new Hono()
  .get(
    '/Employer/:EmployerId',
    sValidator('param', v.object({ EmployerId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId',
    sValidator('param', v.object({ EmployerId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    sValidator('json', EmployerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId',
    sValidator('param', v.object({ EmployerId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/Employer/:EmployerId',
    sValidator('param', v.object({ EmployerId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    sValidator('json', EmployerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/CisLineType/:CisLineTypeId',
    sValidator('param', v.object({ EmployerId: v.string(), CisLineTypeId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/CisLineType/:CisLineTypeId',
    sValidator('param', v.object({ EmployerId: v.string(), CisLineTypeId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    sValidator('json', CisLineTypeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/CisLineType/:CisLineTypeId',
    sValidator('param', v.object({ EmployerId: v.string(), CisLineTypeId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/CisLineType/:CisLineTypeId/Tag/:TagId',
    sValidator(
      'param',
      v.object({ EmployerId: v.string(), CisLineTypeId: v.string(), TagId: v.string() }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/CisLineType/:CisLineTypeId/Tag/:TagId',
    sValidator(
      'param',
      v.object({ EmployerId: v.string(), CisLineTypeId: v.string(), TagId: v.string() }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/CisLineType/:CisLineTypeId/Tag/:TagId',
    sValidator(
      'param',
      v.object({ EmployerId: v.string(), CisLineTypeId: v.string(), TagId: v.string() }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/CisLineType/:CisLineTypeId/Tags',
    sValidator('param', v.object({ EmployerId: v.string(), CisLineTypeId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/CisLineTypes',
    sValidator('param', v.object({ EmployerId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Employer/:EmployerId/CisLineTypes',
    sValidator('param', v.object({ EmployerId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    sValidator('json', CisLineTypeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/CisLineTypes/Tag/:TagId',
    sValidator('param', v.object({ EmployerId: v.string(), TagId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/CisLineTypes/Tags',
    sValidator('param', v.object({ EmployerId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/CisTransaction/:CisTransactionId',
    sValidator('param', v.object({ EmployerId: v.string(), CisTransactionId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/CisTransaction/:CisTransactionId',
    sValidator('param', v.object({ EmployerId: v.string(), CisTransactionId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/CisTransactions',
    sValidator('param', v.object({ EmployerId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/DpsMessage/:DpsMessageId',
    sValidator('param', v.object({ EmployerId: v.string(), DpsMessageId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/DpsMessage/:DpsMessageId',
    sValidator('param', v.object({ EmployerId: v.string(), DpsMessageId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/DpsMessage/:DpsMessageId',
    sValidator('param', v.object({ EmployerId: v.string(), DpsMessageId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/Employer/:EmployerId/DpsMessage/:DpsMessageId',
    sValidator('param', v.object({ EmployerId: v.string(), DpsMessageId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/DpsMessages',
    sValidator('param', v.object({ EmployerId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Employer/:EmployerId/DpsMessages',
    sValidator('param', v.object({ EmployerId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId',
    sValidator('param', v.object({ EmployerId: v.string(), EmployeeId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/Employee/:EmployeeId',
    sValidator('param', v.object({ EmployerId: v.string(), EmployeeId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    sValidator('json', EmployeeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/Employee/:EmployeeId',
    sValidator('param', v.object({ EmployerId: v.string(), EmployeeId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/Employer/:EmployerId/Employee/:EmployeeId',
    sValidator('param', v.object({ EmployerId: v.string(), EmployeeId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    sValidator('json', EmployeeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/AEAssessment/:AEAssessmentId',
    sValidator(
      'param',
      v.object({ EmployerId: v.string(), EmployeeId: v.string(), AEAssessmentId: v.string() }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/Employee/:EmployeeId/AEAssessment/:AEAssessmentId',
    sValidator(
      'param',
      v.object({ EmployerId: v.string(), EmployeeId: v.string(), AEAssessmentId: v.string() }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    sValidator('json', AEAssessmentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/Employee/:EmployeeId/AEAssessment/:AEAssessmentId',
    sValidator(
      'param',
      v.object({ EmployerId: v.string(), EmployeeId: v.string(), AEAssessmentId: v.string() }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/AEAssessments',
    sValidator('param', v.object({ EmployerId: v.string(), EmployeeId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Employer/:EmployerId/Employee/:EmployeeId/AEAssessments',
    sValidator('param', v.object({ EmployerId: v.string(), EmployeeId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    sValidator('json', AEAssessmentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/Commentaries',
    sValidator('param', v.object({ EmployerId: v.string(), EmployeeId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/Commentary/:CommentaryId',
    sValidator(
      'param',
      v.object({ EmployerId: v.string(), EmployeeId: v.string(), CommentaryId: v.string() }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/JournalLines',
    sValidator('param', v.object({ EmployerId: v.string(), EmployeeId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/PayInstruction/:PayInstructionId',
    sValidator(
      'param',
      v.object({ EmployerId: v.string(), EmployeeId: v.string(), PayInstructionId: v.string() }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/Employee/:EmployeeId/PayInstruction/:PayInstructionId',
    sValidator(
      'param',
      v.object({ EmployerId: v.string(), EmployeeId: v.string(), PayInstructionId: v.string() }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    sValidator('json', PayInstructionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/Employee/:EmployeeId/PayInstruction/:PayInstructionId',
    sValidator(
      'param',
      v.object({ EmployerId: v.string(), EmployeeId: v.string(), PayInstructionId: v.string() }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/Employer/:EmployerId/Employee/:EmployeeId/PayInstruction/:PayInstructionId',
    sValidator(
      'param',
      v.object({ EmployerId: v.string(), EmployeeId: v.string(), PayInstructionId: v.string() }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    sValidator('json', PayInstructionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/PayInstruction/:PayInstructionId/Tag/:TagId',
    sValidator(
      'param',
      v.object({
        EmployerId: v.string(),
        EmployeeId: v.string(),
        PayInstructionId: v.string(),
        TagId: v.string(),
      }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/Employee/:EmployeeId/PayInstruction/:PayInstructionId/Tag/:TagId',
    sValidator(
      'param',
      v.object({
        EmployerId: v.string(),
        EmployeeId: v.string(),
        PayInstructionId: v.string(),
        TagId: v.string(),
      }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/Employee/:EmployeeId/PayInstruction/:PayInstructionId/Tag/:TagId',
    sValidator(
      'param',
      v.object({
        EmployerId: v.string(),
        EmployeeId: v.string(),
        PayInstructionId: v.string(),
        TagId: v.string(),
      }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/PayInstruction/:PayInstructionId/Tags',
    sValidator(
      'param',
      v.object({ EmployerId: v.string(), EmployeeId: v.string(), PayInstructionId: v.string() }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/PayInstructions',
    sValidator('param', v.object({ EmployerId: v.string(), EmployeeId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Employer/:EmployerId/Employee/:EmployeeId/PayInstructions',
    sValidator('param', v.object({ EmployerId: v.string(), EmployeeId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    sValidator('json', PayInstructionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/PayInstructions/Tag/:TagId',
    sValidator(
      'param',
      v.object({ EmployerId: v.string(), EmployeeId: v.string(), TagId: v.string() }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/PayInstructions/Tags',
    sValidator('param', v.object({ EmployerId: v.string(), EmployeeId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/PayLine/:PayLineId',
    sValidator(
      'param',
      v.object({ EmployerId: v.string(), EmployeeId: v.string(), PayLineId: v.string() }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/PayLine/:PayLineId/Tag/:TagId',
    sValidator(
      'param',
      v.object({
        EmployerId: v.string(),
        EmployeeId: v.string(),
        PayLineId: v.string(),
        TagId: v.string(),
      }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/Employee/:EmployeeId/PayLine/:PayLineId/Tag/:TagId',
    sValidator(
      'param',
      v.object({
        EmployerId: v.string(),
        EmployeeId: v.string(),
        PayLineId: v.string(),
        TagId: v.string(),
      }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/Employee/:EmployeeId/PayLine/:PayLineId/Tag/:TagId',
    sValidator(
      'param',
      v.object({
        EmployerId: v.string(),
        EmployeeId: v.string(),
        PayLineId: v.string(),
        TagId: v.string(),
      }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/PayLine/:PayLineId/Tags',
    sValidator(
      'param',
      v.object({ EmployerId: v.string(), EmployeeId: v.string(), PayLineId: v.string() }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/PayLines',
    sValidator('param', v.object({ EmployerId: v.string(), EmployeeId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/PayLines/Tag/:TagId',
    sValidator(
      'param',
      v.object({ EmployerId: v.string(), EmployeeId: v.string(), TagId: v.string() }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/PayLines/Tags',
    sValidator('param', v.object({ EmployerId: v.string(), EmployeeId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/PayRuns',
    sValidator('param', v.object({ EmployerId: v.string(), EmployeeId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/Revision/:RevisionNumber',
    sValidator(
      'param',
      v.object({ EmployerId: v.string(), EmployeeId: v.string(), RevisionNumber: v.string() }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/Employee/:EmployeeId/Revision/:RevisionNumber',
    sValidator(
      'param',
      v.object({ EmployerId: v.string(), EmployeeId: v.string(), RevisionNumber: v.string() }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/Revision/:RevisionNumber/Summary',
    sValidator(
      'param',
      v.object({ EmployerId: v.string(), EmployeeId: v.string(), RevisionNumber: v.string() }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/Revisions',
    sValidator('param', v.object({ EmployerId: v.string(), EmployeeId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/Revisions/Summary',
    sValidator('param', v.object({ EmployerId: v.string(), EmployeeId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/Secret/:SecretId',
    sValidator(
      'param',
      v.object({ EmployerId: v.string(), EmployeeId: v.string(), SecretId: v.string() }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/Employee/:EmployeeId/Secret/:SecretId',
    sValidator(
      'param',
      v.object({ EmployerId: v.string(), EmployeeId: v.string(), SecretId: v.string() }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/Employee/:EmployeeId/Secret/:SecretId',
    sValidator(
      'param',
      v.object({ EmployerId: v.string(), EmployeeId: v.string(), SecretId: v.string() }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/Secrets',
    sValidator('param', v.object({ EmployerId: v.string(), EmployeeId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Employer/:EmployerId/Employee/:EmployeeId/Secrets',
    sValidator('param', v.object({ EmployerId: v.string(), EmployeeId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/Summary',
    sValidator('param', v.object({ EmployerId: v.string(), EmployeeId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/Tag/:TagId',
    sValidator(
      'param',
      v.object({ EmployerId: v.string(), EmployeeId: v.string(), TagId: v.string() }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/Employee/:EmployeeId/Tag/:TagId',
    sValidator(
      'param',
      v.object({ EmployerId: v.string(), EmployeeId: v.string(), TagId: v.string() }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/Employee/:EmployeeId/Tag/:TagId',
    sValidator(
      'param',
      v.object({ EmployerId: v.string(), EmployeeId: v.string(), TagId: v.string() }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/Tag/:TagId/:EffectiveDate',
    sValidator(
      'param',
      v.object({
        EmployerId: v.string(),
        EmployeeId: v.string(),
        TagId: v.string(),
        EffectiveDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/Tags',
    sValidator('param', v.object({ EmployerId: v.string(), EmployeeId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/Tags/:EffectiveDate',
    sValidator(
      'param',
      v.object({
        EmployerId: v.string(),
        EmployeeId: v.string(),
        EffectiveDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/:EffectiveDate',
    sValidator(
      'param',
      v.object({
        EmployerId: v.string(),
        EmployeeId: v.string(),
        EffectiveDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/Employee/:EmployeeId/:EffectiveDate',
    sValidator(
      'param',
      v.object({
        EmployerId: v.string(),
        EmployeeId: v.string(),
        EffectiveDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/:EffectiveDate/Summary',
    sValidator(
      'param',
      v.object({
        EmployerId: v.string(),
        EmployeeId: v.string(),
        EffectiveDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employees',
    sValidator('param', v.object({ EmployerId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Employer/:EmployerId/Employees',
    sValidator('param', v.object({ EmployerId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    sValidator('json', EmployeeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employees/Summary',
    sValidator('param', v.object({ EmployerId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employees/Tag/:TagId',
    sValidator('param', v.object({ EmployerId: v.string(), TagId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employees/Tags',
    sValidator('param', v.object({ EmployerId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employees/:EffectiveDate',
    sValidator(
      'param',
      v.object({
        EmployerId: v.string(),
        EffectiveDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employees/:EffectiveDate/Summary',
    sValidator(
      'param',
      v.object({
        EmployerId: v.string(),
        EffectiveDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/HolidayScheme/:HolidaySchemeId',
    sValidator('param', v.object({ EmployerId: v.string(), HolidaySchemeId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/HolidayScheme/:HolidaySchemeId',
    sValidator('param', v.object({ EmployerId: v.string(), HolidaySchemeId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    sValidator('json', HolidaySchemeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/HolidayScheme/:HolidaySchemeId',
    sValidator('param', v.object({ EmployerId: v.string(), HolidaySchemeId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/Employer/:EmployerId/HolidayScheme/:HolidaySchemeId',
    sValidator('param', v.object({ EmployerId: v.string(), HolidaySchemeId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    sValidator('json', HolidaySchemeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/HolidayScheme/:HolidaySchemeId/Revision/:RevisionNumber',
    sValidator(
      'param',
      v.object({ EmployerId: v.string(), HolidaySchemeId: v.string(), RevisionNumber: v.string() }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/HolidayScheme/:HolidaySchemeId/Revision/:RevisionNumber',
    sValidator(
      'param',
      v.object({ EmployerId: v.string(), HolidaySchemeId: v.string(), RevisionNumber: v.string() }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/HolidayScheme/:HolidaySchemeId/Revisions',
    sValidator('param', v.object({ EmployerId: v.string(), HolidaySchemeId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/HolidayScheme/:HolidaySchemeId/Tag/:TagId',
    sValidator(
      'param',
      v.object({ EmployerId: v.string(), HolidaySchemeId: v.string(), TagId: v.string() }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/HolidayScheme/:HolidaySchemeId/Tag/:TagId',
    sValidator(
      'param',
      v.object({ EmployerId: v.string(), HolidaySchemeId: v.string(), TagId: v.string() }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/HolidayScheme/:HolidaySchemeId/Tag/:TagId',
    sValidator(
      'param',
      v.object({ EmployerId: v.string(), HolidaySchemeId: v.string(), TagId: v.string() }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/HolidayScheme/:HolidaySchemeId/Tag/:TagId/:EffectiveDate',
    sValidator(
      'param',
      v.object({
        EmployerId: v.string(),
        HolidaySchemeId: v.string(),
        TagId: v.string(),
        EffectiveDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/HolidayScheme/:HolidaySchemeId/Tags',
    sValidator('param', v.object({ EmployerId: v.string(), HolidaySchemeId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/HolidayScheme/:HolidaySchemeId/Tags/:EffectiveDate',
    sValidator(
      'param',
      v.object({
        EmployerId: v.string(),
        HolidaySchemeId: v.string(),
        EffectiveDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/HolidayScheme/:HolidaySchemeId/:EffectiveDate',
    sValidator(
      'param',
      v.object({
        EmployerId: v.string(),
        HolidaySchemeId: v.string(),
        EffectiveDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/HolidayScheme/:HolidaySchemeId/:EffectiveDate',
    sValidator(
      'param',
      v.object({
        EmployerId: v.string(),
        HolidaySchemeId: v.string(),
        EffectiveDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/HolidaySchemes',
    sValidator('param', v.object({ EmployerId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Employer/:EmployerId/HolidaySchemes',
    sValidator('param', v.object({ EmployerId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    sValidator('json', HolidaySchemeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/HolidaySchemes/Tag/:TagId',
    sValidator('param', v.object({ EmployerId: v.string(), TagId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/HolidaySchemes/Tags',
    sValidator('param', v.object({ EmployerId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/HolidaySchemes/:EffectiveDate',
    sValidator(
      'param',
      v.object({
        EmployerId: v.string(),
        EffectiveDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/JournalInstruction/:JournalInstructionId',
    sValidator('param', v.object({ EmployerId: v.string(), JournalInstructionId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/JournalInstruction/:JournalInstructionId',
    sValidator('param', v.object({ EmployerId: v.string(), JournalInstructionId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/JournalInstruction/:JournalInstructionId',
    sValidator('param', v.object({ EmployerId: v.string(), JournalInstructionId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/JournalInstructions',
    sValidator('param', v.object({ EmployerId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Employer/:EmployerId/JournalInstructions',
    sValidator('param', v.object({ EmployerId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/JournalLine/:JournalLineId',
    sValidator('param', v.object({ EmployerId: v.string(), JournalLineId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/JournalLine/:JournalLineId/Tag/:TagId',
    sValidator(
      'param',
      v.object({ EmployerId: v.string(), JournalLineId: v.string(), TagId: v.string() }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/JournalLine/:JournalLineId/Tag/:TagId',
    sValidator(
      'param',
      v.object({ EmployerId: v.string(), JournalLineId: v.string(), TagId: v.string() }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/JournalLine/:JournalLineId/Tag/:TagId',
    sValidator(
      'param',
      v.object({ EmployerId: v.string(), JournalLineId: v.string(), TagId: v.string() }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/JournalLine/:JournalLineId/Tags',
    sValidator('param', v.object({ EmployerId: v.string(), JournalLineId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/JournalLines',
    sValidator('param', v.object({ EmployerId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/JournalLines/Tag/:TagId',
    sValidator('param', v.object({ EmployerId: v.string(), TagId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/JournalLines/Tags',
    sValidator('param', v.object({ EmployerId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/NominalCode/:NominalCodeId',
    sValidator('param', v.object({ EmployerId: v.string(), NominalCodeId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/NominalCode/:NominalCodeId',
    sValidator('param', v.object({ EmployerId: v.string(), NominalCodeId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    sValidator('json', NominalCodeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/NominalCode/:NominalCodeId',
    sValidator('param', v.object({ EmployerId: v.string(), NominalCodeId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/NominalCode/:NominalCodeId/PayCodes',
    sValidator('param', v.object({ EmployerId: v.string(), NominalCodeId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/NominalCodes',
    sValidator('param', v.object({ EmployerId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Employer/:EmployerId/NominalCodes',
    sValidator('param', v.object({ EmployerId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    sValidator('json', NominalCodeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PayCode/:PayCodeId',
    sValidator('param', v.object({ EmployerId: v.string(), PayCodeId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/PayCode/:PayCodeId',
    sValidator('param', v.object({ EmployerId: v.string(), PayCodeId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    sValidator('json', PayCodeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/PayCode/:PayCodeId',
    sValidator('param', v.object({ EmployerId: v.string(), PayCodeId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/Employer/:EmployerId/PayCode/:PayCodeId',
    sValidator('param', v.object({ EmployerId: v.string(), PayCodeId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    sValidator('json', PayCodeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PayCode/:PayCodeId/Revision/:RevisionNumber',
    sValidator(
      'param',
      v.object({ EmployerId: v.string(), PayCodeId: v.string(), RevisionNumber: v.string() }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/PayCode/:PayCodeId/Revision/:RevisionNumber',
    sValidator(
      'param',
      v.object({ EmployerId: v.string(), PayCodeId: v.string(), RevisionNumber: v.string() }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PayCode/:PayCodeId/Revisions',
    sValidator('param', v.object({ EmployerId: v.string(), PayCodeId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PayCode/:PayCodeId/Tag/:TagId',
    sValidator(
      'param',
      v.object({ EmployerId: v.string(), PayCodeId: v.string(), TagId: v.string() }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/PayCode/:PayCodeId/Tag/:TagId',
    sValidator(
      'param',
      v.object({ EmployerId: v.string(), PayCodeId: v.string(), TagId: v.string() }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/PayCode/:PayCodeId/Tag/:TagId',
    sValidator(
      'param',
      v.object({ EmployerId: v.string(), PayCodeId: v.string(), TagId: v.string() }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PayCode/:PayCodeId/Tags',
    sValidator('param', v.object({ EmployerId: v.string(), PayCodeId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PayCode/:PayCodeId/:EffectiveDate',
    sValidator(
      'param',
      v.object({
        EmployerId: v.string(),
        PayCodeId: v.string(),
        EffectiveDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/PayCode/:PayCodeId/:EffectiveDate',
    sValidator(
      'param',
      v.object({
        EmployerId: v.string(),
        PayCodeId: v.string(),
        EffectiveDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PayCodes',
    sValidator('param', v.object({ EmployerId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Employer/:EmployerId/PayCodes',
    sValidator('param', v.object({ EmployerId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    sValidator('json', PayCodeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PayCodes/Tag/:TagId',
    sValidator('param', v.object({ EmployerId: v.string(), TagId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PayCodes/Tags',
    sValidator('param', v.object({ EmployerId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PayCodes/:EffectiveDate',
    sValidator(
      'param',
      v.object({
        EmployerId: v.string(),
        EffectiveDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId',
    sValidator('param', v.object({ EmployerId: v.string(), PayScheduleId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId',
    sValidator('param', v.object({ EmployerId: v.string(), PayScheduleId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    sValidator('json', PayScheduleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId',
    sValidator('param', v.object({ EmployerId: v.string(), PayScheduleId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/Employees',
    sValidator('param', v.object({ EmployerId: v.string(), PayScheduleId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/Employees/:EffectiveDate',
    sValidator(
      'param',
      v.object({
        EmployerId: v.string(),
        PayScheduleId: v.string(),
        EffectiveDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/PayRun/:PayRunId',
    sValidator(
      'param',
      v.object({ EmployerId: v.string(), PayScheduleId: v.string(), PayRunId: v.string() }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/PayRun/:PayRunId',
    sValidator(
      'param',
      v.object({ EmployerId: v.string(), PayScheduleId: v.string(), PayRunId: v.string() }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/PayRun/:PayRunId/AEAssessments',
    sValidator(
      'param',
      v.object({ EmployerId: v.string(), PayScheduleId: v.string(), PayRunId: v.string() }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/PayRun/:PayRunId/Commentaries',
    sValidator(
      'param',
      v.object({ EmployerId: v.string(), PayScheduleId: v.string(), PayRunId: v.string() }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/PayRun/:PayRunId/Employee/:EmployeeId',
    sValidator(
      'param',
      v.object({
        EmployerId: v.string(),
        PayScheduleId: v.string(),
        PayRunId: v.string(),
        EmployeeId: v.string(),
      }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/PayRun/:PayRunId/Employee/:EmployeeId/Commentary',
    sValidator(
      'param',
      v.object({
        EmployerId: v.string(),
        PayScheduleId: v.string(),
        PayRunId: v.string(),
        EmployeeId: v.string(),
      }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/PayRun/:PayRunId/Employees',
    sValidator(
      'param',
      v.object({ EmployerId: v.string(), PayScheduleId: v.string(), PayRunId: v.string() }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/PayRun/:PayRunId/JournalLines',
    sValidator(
      'param',
      v.object({ EmployerId: v.string(), PayScheduleId: v.string(), PayRunId: v.string() }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/PayRun/:PayRunId/PayLines',
    sValidator(
      'param',
      v.object({ EmployerId: v.string(), PayScheduleId: v.string(), PayRunId: v.string() }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/PayRun/:PayRunId/ReportLines',
    sValidator(
      'param',
      v.object({ EmployerId: v.string(), PayScheduleId: v.string(), PayRunId: v.string() }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/PayRun/:PayRunId/Tag/:TagId',
    sValidator(
      'param',
      v.object({
        EmployerId: v.string(),
        PayScheduleId: v.string(),
        PayRunId: v.string(),
        TagId: v.string(),
      }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/PayRun/:PayRunId/Tag/:TagId',
    sValidator(
      'param',
      v.object({
        EmployerId: v.string(),
        PayScheduleId: v.string(),
        PayRunId: v.string(),
        TagId: v.string(),
      }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/PayRun/:PayRunId/Tag/:TagId',
    sValidator(
      'param',
      v.object({
        EmployerId: v.string(),
        PayScheduleId: v.string(),
        PayRunId: v.string(),
        TagId: v.string(),
      }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/PayRun/:PayRunId/Tags',
    sValidator(
      'param',
      v.object({ EmployerId: v.string(), PayScheduleId: v.string(), PayRunId: v.string() }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/PayRuns',
    sValidator('param', v.object({ EmployerId: v.string(), PayScheduleId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/PayRuns/Tag/:TagId',
    sValidator(
      'param',
      v.object({ EmployerId: v.string(), PayScheduleId: v.string(), TagId: v.string() }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/PayRuns/Tags',
    sValidator('param', v.object({ EmployerId: v.string(), PayScheduleId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/Tag/:TagId',
    sValidator(
      'param',
      v.object({ EmployerId: v.string(), PayScheduleId: v.string(), TagId: v.string() }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/Tag/:TagId',
    sValidator(
      'param',
      v.object({ EmployerId: v.string(), PayScheduleId: v.string(), TagId: v.string() }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/Tag/:TagId',
    sValidator(
      'param',
      v.object({ EmployerId: v.string(), PayScheduleId: v.string(), TagId: v.string() }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/Tags',
    sValidator('param', v.object({ EmployerId: v.string(), PayScheduleId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PaySchedules',
    sValidator('param', v.object({ EmployerId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Employer/:EmployerId/PaySchedules',
    sValidator('param', v.object({ EmployerId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    sValidator('json', PayScheduleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PaySchedules/Tag/:TagId',
    sValidator('param', v.object({ EmployerId: v.string(), TagId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PaySchedules/Tags',
    sValidator('param', v.object({ EmployerId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Pension/:PensionId',
    sValidator('param', v.object({ EmployerId: v.string(), PensionId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/Pension/:PensionId',
    sValidator('param', v.object({ EmployerId: v.string(), PensionId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    sValidator('json', PensionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/Pension/:PensionId',
    sValidator('param', v.object({ EmployerId: v.string(), PensionId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/Employer/:EmployerId/Pension/:PensionId',
    sValidator('param', v.object({ EmployerId: v.string(), PensionId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    sValidator('json', PensionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Pension/:PensionId/Revision/:RevisionNumber',
    sValidator(
      'param',
      v.object({ EmployerId: v.string(), PensionId: v.string(), RevisionNumber: v.string() }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/Pension/:PensionId/Revision/:RevisionNumber',
    sValidator(
      'param',
      v.object({ EmployerId: v.string(), PensionId: v.string(), RevisionNumber: v.string() }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Pension/:PensionId/Revisions',
    sValidator('param', v.object({ EmployerId: v.string(), PensionId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Pension/:PensionId/:EffectiveDate',
    sValidator(
      'param',
      v.object({
        EmployerId: v.string(),
        PensionId: v.string(),
        EffectiveDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/Pension/:PensionId/:EffectiveDate',
    sValidator(
      'param',
      v.object({
        EmployerId: v.string(),
        PensionId: v.string(),
        EffectiveDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Pensions',
    sValidator('param', v.object({ EmployerId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Employer/:EmployerId/Pensions',
    sValidator('param', v.object({ EmployerId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    sValidator('json', PensionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Pensions/:EffectiveDate',
    sValidator(
      'param',
      v.object({
        EmployerId: v.string(),
        EffectiveDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/ReportLine/:ReportLineId',
    sValidator('param', v.object({ EmployerId: v.string(), ReportLineId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/ReportLines',
    sValidator('param', v.object({ EmployerId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/ReportingInstruction/:ReportingInstructionId',
    sValidator('param', v.object({ EmployerId: v.string(), ReportingInstructionId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/ReportingInstruction/:ReportingInstructionId',
    sValidator('param', v.object({ EmployerId: v.string(), ReportingInstructionId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    sValidator('json', ReportingInstructionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/ReportingInstruction/:ReportingInstructionId',
    sValidator('param', v.object({ EmployerId: v.string(), ReportingInstructionId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/ReportingInstructions',
    sValidator('param', v.object({ EmployerId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Employer/:EmployerId/ReportingInstructions',
    sValidator('param', v.object({ EmployerId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    sValidator('json', ReportingInstructionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Revision/:RevisionNumber',
    sValidator('param', v.object({ EmployerId: v.string(), RevisionNumber: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/Revision/:RevisionNumber',
    sValidator('param', v.object({ EmployerId: v.string(), RevisionNumber: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Revision/:RevisionNumber/Summary',
    sValidator('param', v.object({ EmployerId: v.string(), RevisionNumber: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Revisions',
    sValidator('param', v.object({ EmployerId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Revisions/Summary',
    sValidator('param', v.object({ EmployerId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/RtiTransaction/:RtiTransactionId',
    sValidator('param', v.object({ EmployerId: v.string(), RtiTransactionId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/RtiTransaction/:RtiTransactionId',
    sValidator('param', v.object({ EmployerId: v.string(), RtiTransactionId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/RtiTransaction/:RtiTransactionId/Summary',
    sValidator('param', v.object({ EmployerId: v.string(), RtiTransactionId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/RtiTransaction/:RtiTransactionId/Tag/:TagId',
    sValidator(
      'param',
      v.object({ EmployerId: v.string(), RtiTransactionId: v.string(), TagId: v.string() }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/RtiTransaction/:RtiTransactionId/Tag/:TagId',
    sValidator(
      'param',
      v.object({ EmployerId: v.string(), RtiTransactionId: v.string(), TagId: v.string() }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/RtiTransaction/:RtiTransactionId/Tag/:TagId',
    sValidator(
      'param',
      v.object({ EmployerId: v.string(), RtiTransactionId: v.string(), TagId: v.string() }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/RtiTransaction/:RtiTransactionId/Tags',
    sValidator('param', v.object({ EmployerId: v.string(), RtiTransactionId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/RtiTransactions',
    sValidator('param', v.object({ EmployerId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/RtiTransactions/Summary',
    sValidator('param', v.object({ EmployerId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/RtiTransactions/Tag/:TagId',
    sValidator('param', v.object({ EmployerId: v.string(), TagId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/RtiTransactions/Tags',
    sValidator('param', v.object({ EmployerId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Secret/:SecretId',
    sValidator('param', v.object({ EmployerId: v.string(), SecretId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/Secret/:SecretId',
    sValidator('param', v.object({ EmployerId: v.string(), SecretId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/Secret/:SecretId',
    sValidator('param', v.object({ EmployerId: v.string(), SecretId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Secrets',
    sValidator('param', v.object({ EmployerId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Employer/:EmployerId/Secrets',
    sValidator('param', v.object({ EmployerId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/SubContractor/:SubContractorId',
    sValidator('param', v.object({ EmployerId: v.string(), SubContractorId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/SubContractor/:SubContractorId',
    sValidator('param', v.object({ EmployerId: v.string(), SubContractorId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    sValidator('json', SubContractorSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/SubContractor/:SubContractorId',
    sValidator('param', v.object({ EmployerId: v.string(), SubContractorId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/Employer/:EmployerId/SubContractor/:SubContractorId',
    sValidator('param', v.object({ EmployerId: v.string(), SubContractorId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    sValidator('json', SubContractorSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/CisInstruction/:CisInstructionId',
    sValidator(
      'param',
      v.object({
        EmployerId: v.string(),
        SubContractorId: v.string(),
        CisInstructionId: v.string(),
      }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/CisInstruction/:CisInstructionId',
    sValidator(
      'param',
      v.object({
        EmployerId: v.string(),
        SubContractorId: v.string(),
        CisInstructionId: v.string(),
      }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    sValidator('json', CisInstructionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/CisInstruction/:CisInstructionId',
    sValidator(
      'param',
      v.object({
        EmployerId: v.string(),
        SubContractorId: v.string(),
        CisInstructionId: v.string(),
      }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/CisInstruction/:CisInstructionId',
    sValidator(
      'param',
      v.object({
        EmployerId: v.string(),
        SubContractorId: v.string(),
        CisInstructionId: v.string(),
      }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/CisInstruction/:CisInstructionId/Tag/:TagId',
    sValidator(
      'param',
      v.object({
        EmployerId: v.string(),
        SubContractorId: v.string(),
        CisInstructionId: v.string(),
        TagId: v.string(),
      }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/CisInstruction/:CisInstructionId/Tag/:TagId',
    sValidator(
      'param',
      v.object({
        EmployerId: v.string(),
        SubContractorId: v.string(),
        CisInstructionId: v.string(),
        TagId: v.string(),
      }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/CisInstruction/:CisInstructionId/Tag/:TagId',
    sValidator(
      'param',
      v.object({
        EmployerId: v.string(),
        SubContractorId: v.string(),
        CisInstructionId: v.string(),
        TagId: v.string(),
      }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/CisInstruction/:CisInstructionId/Tags',
    sValidator(
      'param',
      v.object({
        EmployerId: v.string(),
        SubContractorId: v.string(),
        CisInstructionId: v.string(),
      }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/CisInstructions',
    sValidator('param', v.object({ EmployerId: v.string(), SubContractorId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/CisInstructions',
    sValidator('param', v.object({ EmployerId: v.string(), SubContractorId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    sValidator('json', CisInstructionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/CisInstructions/Tag/:TagId',
    sValidator(
      'param',
      v.object({ EmployerId: v.string(), SubContractorId: v.string(), TagId: v.string() }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/CisInstructions/Tags',
    sValidator('param', v.object({ EmployerId: v.string(), SubContractorId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/CisLine/:CisLineId',
    sValidator(
      'param',
      v.object({ EmployerId: v.string(), SubContractorId: v.string(), CisLineId: v.string() }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/CisLine/:CisLineId',
    sValidator(
      'param',
      v.object({ EmployerId: v.string(), SubContractorId: v.string(), CisLineId: v.string() }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/CisLine/:CisLineId/Tag/:TagId',
    sValidator(
      'param',
      v.object({
        EmployerId: v.string(),
        SubContractorId: v.string(),
        CisLineId: v.string(),
        TagId: v.string(),
      }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/CisLine/:CisLineId/Tag/:TagId',
    sValidator(
      'param',
      v.object({
        EmployerId: v.string(),
        SubContractorId: v.string(),
        CisLineId: v.string(),
        TagId: v.string(),
      }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/CisLine/:CisLineId/Tag/:TagId',
    sValidator(
      'param',
      v.object({
        EmployerId: v.string(),
        SubContractorId: v.string(),
        CisLineId: v.string(),
        TagId: v.string(),
      }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/CisLine/:CisLineId/Tags',
    sValidator(
      'param',
      v.object({ EmployerId: v.string(), SubContractorId: v.string(), CisLineId: v.string() }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/CisLines',
    sValidator('param', v.object({ EmployerId: v.string(), SubContractorId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/CisLines/Tag/:TagId',
    sValidator(
      'param',
      v.object({ EmployerId: v.string(), SubContractorId: v.string(), TagId: v.string() }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/CisLines/Tags',
    sValidator('param', v.object({ EmployerId: v.string(), SubContractorId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/JournalLines',
    sValidator('param', v.object({ EmployerId: v.string(), SubContractorId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/Revision/:RevisionNumber',
    sValidator(
      'param',
      v.object({ EmployerId: v.string(), SubContractorId: v.string(), RevisionNumber: v.string() }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/Revision/:RevisionNumber',
    sValidator(
      'param',
      v.object({ EmployerId: v.string(), SubContractorId: v.string(), RevisionNumber: v.string() }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/Revisions',
    sValidator('param', v.object({ EmployerId: v.string(), SubContractorId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/Tag/:TagId',
    sValidator(
      'param',
      v.object({ EmployerId: v.string(), SubContractorId: v.string(), TagId: v.string() }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/Tag/:TagId',
    sValidator(
      'param',
      v.object({ EmployerId: v.string(), SubContractorId: v.string(), TagId: v.string() }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/Tag/:TagId',
    sValidator(
      'param',
      v.object({ EmployerId: v.string(), SubContractorId: v.string(), TagId: v.string() }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/Tag/:TagId/:EffectiveDate',
    sValidator(
      'param',
      v.object({
        EmployerId: v.string(),
        SubContractorId: v.string(),
        TagId: v.string(),
        EffectiveDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/Tags',
    sValidator('param', v.object({ EmployerId: v.string(), SubContractorId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/Tags/:EffectiveDate',
    sValidator(
      'param',
      v.object({
        EmployerId: v.string(),
        SubContractorId: v.string(),
        EffectiveDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/:EffectiveDate',
    sValidator(
      'param',
      v.object({
        EmployerId: v.string(),
        SubContractorId: v.string(),
        EffectiveDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/:EffectiveDate',
    sValidator(
      'param',
      v.object({
        EmployerId: v.string(),
        SubContractorId: v.string(),
        EffectiveDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/SubContractors',
    sValidator('param', v.object({ EmployerId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Employer/:EmployerId/SubContractors',
    sValidator('param', v.object({ EmployerId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    sValidator('json', SubContractorSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/SubContractors/Tag/:TagId',
    sValidator('param', v.object({ EmployerId: v.string(), TagId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/SubContractors/Tags',
    sValidator('param', v.object({ EmployerId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/SubContractors/:EffectiveDate',
    sValidator(
      'param',
      v.object({
        EmployerId: v.string(),
        EffectiveDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Summary',
    sValidator('param', v.object({ EmployerId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Tag/:TagId',
    sValidator('param', v.object({ EmployerId: v.string(), TagId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/Tag/:TagId',
    sValidator('param', v.object({ EmployerId: v.string(), TagId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/Tag/:TagId',
    sValidator('param', v.object({ EmployerId: v.string(), TagId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Tag/:TagId/:EffectiveDate',
    sValidator(
      'param',
      v.object({
        EmployerId: v.string(),
        TagId: v.string(),
        EffectiveDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Tags',
    sValidator('param', v.object({ EmployerId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Tags/:EffectiveDate',
    sValidator(
      'param',
      v.object({
        EmployerId: v.string(),
        EffectiveDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/ThirdPartyTransaction/:ThirdPartyTransactionId',
    sValidator('param', v.object({ EmployerId: v.string(), ThirdPartyTransactionId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/ThirdPartyTransaction/:ThirdPartyTransactionId',
    sValidator('param', v.object({ EmployerId: v.string(), ThirdPartyTransactionId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/ThirdPartyTransaction/:ThirdPartyTransactionId/Tag/:TagId',
    sValidator(
      'param',
      v.object({ EmployerId: v.string(), ThirdPartyTransactionId: v.string(), TagId: v.string() }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/ThirdPartyTransaction/:ThirdPartyTransactionId/Tag/:TagId',
    sValidator(
      'param',
      v.object({ EmployerId: v.string(), ThirdPartyTransactionId: v.string(), TagId: v.string() }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/ThirdPartyTransaction/:ThirdPartyTransactionId/Tag/:TagId',
    sValidator(
      'param',
      v.object({ EmployerId: v.string(), ThirdPartyTransactionId: v.string(), TagId: v.string() }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/ThirdPartyTransaction/:ThirdPartyTransactionId/Tags',
    sValidator('param', v.object({ EmployerId: v.string(), ThirdPartyTransactionId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/ThirdPartyTransactions',
    sValidator('param', v.object({ EmployerId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/ThirdPartyTransactions/Tag/:TagId',
    sValidator('param', v.object({ EmployerId: v.string(), TagId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/ThirdPartyTransactions/Tags',
    sValidator('param', v.object({ EmployerId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/:EffectiveDate',
    sValidator(
      'param',
      v.object({
        EmployerId: v.string(),
        EffectiveDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/:EffectiveDate',
    sValidator(
      'param',
      v.object({
        EmployerId: v.string(),
        EffectiveDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/:EffectiveDate/Summary',
    sValidator(
      'param',
      v.object({
        EmployerId: v.string(),
        EffectiveDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
