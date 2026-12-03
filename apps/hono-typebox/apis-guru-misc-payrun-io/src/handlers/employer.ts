import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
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
    tbValidator('param', Type.Object({ EmployerId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId',
    tbValidator('param', Type.Object({ EmployerId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    tbValidator('json', EmployerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId',
    tbValidator('param', Type.Object({ EmployerId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/Employer/:EmployerId',
    tbValidator('param', Type.Object({ EmployerId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    tbValidator('json', EmployerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/CisLineType/:CisLineTypeId',
    tbValidator('param', Type.Object({ EmployerId: Type.String(), CisLineTypeId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/CisLineType/:CisLineTypeId',
    tbValidator('param', Type.Object({ EmployerId: Type.String(), CisLineTypeId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    tbValidator('json', CisLineTypeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/CisLineType/:CisLineTypeId',
    tbValidator('param', Type.Object({ EmployerId: Type.String(), CisLineTypeId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/CisLineType/:CisLineTypeId/Tag/:TagId',
    tbValidator(
      'param',
      Type.Object({
        EmployerId: Type.String(),
        CisLineTypeId: Type.String(),
        TagId: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/CisLineType/:CisLineTypeId/Tag/:TagId',
    tbValidator(
      'param',
      Type.Object({
        EmployerId: Type.String(),
        CisLineTypeId: Type.String(),
        TagId: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/CisLineType/:CisLineTypeId/Tag/:TagId',
    tbValidator(
      'param',
      Type.Object({
        EmployerId: Type.String(),
        CisLineTypeId: Type.String(),
        TagId: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/CisLineType/:CisLineTypeId/Tags',
    tbValidator('param', Type.Object({ EmployerId: Type.String(), CisLineTypeId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/CisLineTypes',
    tbValidator('param', Type.Object({ EmployerId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Employer/:EmployerId/CisLineTypes',
    tbValidator('param', Type.Object({ EmployerId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    tbValidator('json', CisLineTypeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/CisLineTypes/Tag/:TagId',
    tbValidator('param', Type.Object({ EmployerId: Type.String(), TagId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/CisLineTypes/Tags',
    tbValidator('param', Type.Object({ EmployerId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/CisTransaction/:CisTransactionId',
    tbValidator(
      'param',
      Type.Object({ EmployerId: Type.String(), CisTransactionId: Type.String() }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/CisTransaction/:CisTransactionId',
    tbValidator(
      'param',
      Type.Object({ EmployerId: Type.String(), CisTransactionId: Type.String() }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/CisTransactions',
    tbValidator('param', Type.Object({ EmployerId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/DpsMessage/:DpsMessageId',
    tbValidator('param', Type.Object({ EmployerId: Type.String(), DpsMessageId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/DpsMessage/:DpsMessageId',
    tbValidator('param', Type.Object({ EmployerId: Type.String(), DpsMessageId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/DpsMessage/:DpsMessageId',
    tbValidator('param', Type.Object({ EmployerId: Type.String(), DpsMessageId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/Employer/:EmployerId/DpsMessage/:DpsMessageId',
    tbValidator('param', Type.Object({ EmployerId: Type.String(), DpsMessageId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/DpsMessages',
    tbValidator('param', Type.Object({ EmployerId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Employer/:EmployerId/DpsMessages',
    tbValidator('param', Type.Object({ EmployerId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId',
    tbValidator('param', Type.Object({ EmployerId: Type.String(), EmployeeId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/Employee/:EmployeeId',
    tbValidator('param', Type.Object({ EmployerId: Type.String(), EmployeeId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    tbValidator('json', EmployeeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/Employee/:EmployeeId',
    tbValidator('param', Type.Object({ EmployerId: Type.String(), EmployeeId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/Employer/:EmployerId/Employee/:EmployeeId',
    tbValidator('param', Type.Object({ EmployerId: Type.String(), EmployeeId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    tbValidator('json', EmployeeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/AEAssessment/:AEAssessmentId',
    tbValidator(
      'param',
      Type.Object({
        EmployerId: Type.String(),
        EmployeeId: Type.String(),
        AEAssessmentId: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/Employee/:EmployeeId/AEAssessment/:AEAssessmentId',
    tbValidator(
      'param',
      Type.Object({
        EmployerId: Type.String(),
        EmployeeId: Type.String(),
        AEAssessmentId: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    tbValidator('json', AEAssessmentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/Employee/:EmployeeId/AEAssessment/:AEAssessmentId',
    tbValidator(
      'param',
      Type.Object({
        EmployerId: Type.String(),
        EmployeeId: Type.String(),
        AEAssessmentId: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/AEAssessments',
    tbValidator('param', Type.Object({ EmployerId: Type.String(), EmployeeId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Employer/:EmployerId/Employee/:EmployeeId/AEAssessments',
    tbValidator('param', Type.Object({ EmployerId: Type.String(), EmployeeId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    tbValidator('json', AEAssessmentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/Commentaries',
    tbValidator('param', Type.Object({ EmployerId: Type.String(), EmployeeId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/Commentary/:CommentaryId',
    tbValidator(
      'param',
      Type.Object({
        EmployerId: Type.String(),
        EmployeeId: Type.String(),
        CommentaryId: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/JournalLines',
    tbValidator('param', Type.Object({ EmployerId: Type.String(), EmployeeId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/PayInstruction/:PayInstructionId',
    tbValidator(
      'param',
      Type.Object({
        EmployerId: Type.String(),
        EmployeeId: Type.String(),
        PayInstructionId: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/Employee/:EmployeeId/PayInstruction/:PayInstructionId',
    tbValidator(
      'param',
      Type.Object({
        EmployerId: Type.String(),
        EmployeeId: Type.String(),
        PayInstructionId: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    tbValidator('json', PayInstructionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/Employee/:EmployeeId/PayInstruction/:PayInstructionId',
    tbValidator(
      'param',
      Type.Object({
        EmployerId: Type.String(),
        EmployeeId: Type.String(),
        PayInstructionId: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/Employer/:EmployerId/Employee/:EmployeeId/PayInstruction/:PayInstructionId',
    tbValidator(
      'param',
      Type.Object({
        EmployerId: Type.String(),
        EmployeeId: Type.String(),
        PayInstructionId: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    tbValidator('json', PayInstructionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/PayInstruction/:PayInstructionId/Tag/:TagId',
    tbValidator(
      'param',
      Type.Object({
        EmployerId: Type.String(),
        EmployeeId: Type.String(),
        PayInstructionId: Type.String(),
        TagId: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/Employee/:EmployeeId/PayInstruction/:PayInstructionId/Tag/:TagId',
    tbValidator(
      'param',
      Type.Object({
        EmployerId: Type.String(),
        EmployeeId: Type.String(),
        PayInstructionId: Type.String(),
        TagId: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/Employee/:EmployeeId/PayInstruction/:PayInstructionId/Tag/:TagId',
    tbValidator(
      'param',
      Type.Object({
        EmployerId: Type.String(),
        EmployeeId: Type.String(),
        PayInstructionId: Type.String(),
        TagId: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/PayInstruction/:PayInstructionId/Tags',
    tbValidator(
      'param',
      Type.Object({
        EmployerId: Type.String(),
        EmployeeId: Type.String(),
        PayInstructionId: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/PayInstructions',
    tbValidator('param', Type.Object({ EmployerId: Type.String(), EmployeeId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Employer/:EmployerId/Employee/:EmployeeId/PayInstructions',
    tbValidator('param', Type.Object({ EmployerId: Type.String(), EmployeeId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    tbValidator('json', PayInstructionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/PayInstructions/Tag/:TagId',
    tbValidator(
      'param',
      Type.Object({ EmployerId: Type.String(), EmployeeId: Type.String(), TagId: Type.String() }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/PayInstructions/Tags',
    tbValidator('param', Type.Object({ EmployerId: Type.String(), EmployeeId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/PayLine/:PayLineId',
    tbValidator(
      'param',
      Type.Object({
        EmployerId: Type.String(),
        EmployeeId: Type.String(),
        PayLineId: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/PayLine/:PayLineId/Tag/:TagId',
    tbValidator(
      'param',
      Type.Object({
        EmployerId: Type.String(),
        EmployeeId: Type.String(),
        PayLineId: Type.String(),
        TagId: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/Employee/:EmployeeId/PayLine/:PayLineId/Tag/:TagId',
    tbValidator(
      'param',
      Type.Object({
        EmployerId: Type.String(),
        EmployeeId: Type.String(),
        PayLineId: Type.String(),
        TagId: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/Employee/:EmployeeId/PayLine/:PayLineId/Tag/:TagId',
    tbValidator(
      'param',
      Type.Object({
        EmployerId: Type.String(),
        EmployeeId: Type.String(),
        PayLineId: Type.String(),
        TagId: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/PayLine/:PayLineId/Tags',
    tbValidator(
      'param',
      Type.Object({
        EmployerId: Type.String(),
        EmployeeId: Type.String(),
        PayLineId: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/PayLines',
    tbValidator('param', Type.Object({ EmployerId: Type.String(), EmployeeId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/PayLines/Tag/:TagId',
    tbValidator(
      'param',
      Type.Object({ EmployerId: Type.String(), EmployeeId: Type.String(), TagId: Type.String() }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/PayLines/Tags',
    tbValidator('param', Type.Object({ EmployerId: Type.String(), EmployeeId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/PayRuns',
    tbValidator('param', Type.Object({ EmployerId: Type.String(), EmployeeId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/Revision/:RevisionNumber',
    tbValidator(
      'param',
      Type.Object({
        EmployerId: Type.String(),
        EmployeeId: Type.String(),
        RevisionNumber: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/Employee/:EmployeeId/Revision/:RevisionNumber',
    tbValidator(
      'param',
      Type.Object({
        EmployerId: Type.String(),
        EmployeeId: Type.String(),
        RevisionNumber: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/Revision/:RevisionNumber/Summary',
    tbValidator(
      'param',
      Type.Object({
        EmployerId: Type.String(),
        EmployeeId: Type.String(),
        RevisionNumber: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/Revisions',
    tbValidator('param', Type.Object({ EmployerId: Type.String(), EmployeeId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/Revisions/Summary',
    tbValidator('param', Type.Object({ EmployerId: Type.String(), EmployeeId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/Secret/:SecretId',
    tbValidator(
      'param',
      Type.Object({
        EmployerId: Type.String(),
        EmployeeId: Type.String(),
        SecretId: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/Employee/:EmployeeId/Secret/:SecretId',
    tbValidator(
      'param',
      Type.Object({
        EmployerId: Type.String(),
        EmployeeId: Type.String(),
        SecretId: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/Employee/:EmployeeId/Secret/:SecretId',
    tbValidator(
      'param',
      Type.Object({
        EmployerId: Type.String(),
        EmployeeId: Type.String(),
        SecretId: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/Secrets',
    tbValidator('param', Type.Object({ EmployerId: Type.String(), EmployeeId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Employer/:EmployerId/Employee/:EmployeeId/Secrets',
    tbValidator('param', Type.Object({ EmployerId: Type.String(), EmployeeId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/Summary',
    tbValidator('param', Type.Object({ EmployerId: Type.String(), EmployeeId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/Tag/:TagId',
    tbValidator(
      'param',
      Type.Object({ EmployerId: Type.String(), EmployeeId: Type.String(), TagId: Type.String() }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/Employee/:EmployeeId/Tag/:TagId',
    tbValidator(
      'param',
      Type.Object({ EmployerId: Type.String(), EmployeeId: Type.String(), TagId: Type.String() }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/Employee/:EmployeeId/Tag/:TagId',
    tbValidator(
      'param',
      Type.Object({ EmployerId: Type.String(), EmployeeId: Type.String(), TagId: Type.String() }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/Tag/:TagId/:EffectiveDate',
    tbValidator(
      'param',
      Type.Object({
        EmployerId: Type.String(),
        EmployeeId: Type.String(),
        TagId: Type.String(),
        EffectiveDate: Type.String({ format: 'date' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/Tags',
    tbValidator('param', Type.Object({ EmployerId: Type.String(), EmployeeId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/Tags/:EffectiveDate',
    tbValidator(
      'param',
      Type.Object({
        EmployerId: Type.String(),
        EmployeeId: Type.String(),
        EffectiveDate: Type.String({ format: 'date' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/:EffectiveDate',
    tbValidator(
      'param',
      Type.Object({
        EmployerId: Type.String(),
        EmployeeId: Type.String(),
        EffectiveDate: Type.String({ format: 'date' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/Employee/:EmployeeId/:EffectiveDate',
    tbValidator(
      'param',
      Type.Object({
        EmployerId: Type.String(),
        EmployeeId: Type.String(),
        EffectiveDate: Type.String({ format: 'date' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/:EffectiveDate/Summary',
    tbValidator(
      'param',
      Type.Object({
        EmployerId: Type.String(),
        EmployeeId: Type.String(),
        EffectiveDate: Type.String({ format: 'date' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employees',
    tbValidator('param', Type.Object({ EmployerId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Employer/:EmployerId/Employees',
    tbValidator('param', Type.Object({ EmployerId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    tbValidator('json', EmployeeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employees/Summary',
    tbValidator('param', Type.Object({ EmployerId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employees/Tag/:TagId',
    tbValidator('param', Type.Object({ EmployerId: Type.String(), TagId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employees/Tags',
    tbValidator('param', Type.Object({ EmployerId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employees/:EffectiveDate',
    tbValidator(
      'param',
      Type.Object({ EmployerId: Type.String(), EffectiveDate: Type.String({ format: 'date' }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employees/:EffectiveDate/Summary',
    tbValidator(
      'param',
      Type.Object({ EmployerId: Type.String(), EffectiveDate: Type.String({ format: 'date' }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/HolidayScheme/:HolidaySchemeId',
    tbValidator(
      'param',
      Type.Object({ EmployerId: Type.String(), HolidaySchemeId: Type.String() }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/HolidayScheme/:HolidaySchemeId',
    tbValidator(
      'param',
      Type.Object({ EmployerId: Type.String(), HolidaySchemeId: Type.String() }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    tbValidator('json', HolidaySchemeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/HolidayScheme/:HolidaySchemeId',
    tbValidator(
      'param',
      Type.Object({ EmployerId: Type.String(), HolidaySchemeId: Type.String() }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/Employer/:EmployerId/HolidayScheme/:HolidaySchemeId',
    tbValidator(
      'param',
      Type.Object({ EmployerId: Type.String(), HolidaySchemeId: Type.String() }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    tbValidator('json', HolidaySchemeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/HolidayScheme/:HolidaySchemeId/Revision/:RevisionNumber',
    tbValidator(
      'param',
      Type.Object({
        EmployerId: Type.String(),
        HolidaySchemeId: Type.String(),
        RevisionNumber: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/HolidayScheme/:HolidaySchemeId/Revision/:RevisionNumber',
    tbValidator(
      'param',
      Type.Object({
        EmployerId: Type.String(),
        HolidaySchemeId: Type.String(),
        RevisionNumber: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/HolidayScheme/:HolidaySchemeId/Revisions',
    tbValidator(
      'param',
      Type.Object({ EmployerId: Type.String(), HolidaySchemeId: Type.String() }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/HolidayScheme/:HolidaySchemeId/Tag/:TagId',
    tbValidator(
      'param',
      Type.Object({
        EmployerId: Type.String(),
        HolidaySchemeId: Type.String(),
        TagId: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/HolidayScheme/:HolidaySchemeId/Tag/:TagId',
    tbValidator(
      'param',
      Type.Object({
        EmployerId: Type.String(),
        HolidaySchemeId: Type.String(),
        TagId: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/HolidayScheme/:HolidaySchemeId/Tag/:TagId',
    tbValidator(
      'param',
      Type.Object({
        EmployerId: Type.String(),
        HolidaySchemeId: Type.String(),
        TagId: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/HolidayScheme/:HolidaySchemeId/Tag/:TagId/:EffectiveDate',
    tbValidator(
      'param',
      Type.Object({
        EmployerId: Type.String(),
        HolidaySchemeId: Type.String(),
        TagId: Type.String(),
        EffectiveDate: Type.String({ format: 'date' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/HolidayScheme/:HolidaySchemeId/Tags',
    tbValidator(
      'param',
      Type.Object({ EmployerId: Type.String(), HolidaySchemeId: Type.String() }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/HolidayScheme/:HolidaySchemeId/Tags/:EffectiveDate',
    tbValidator(
      'param',
      Type.Object({
        EmployerId: Type.String(),
        HolidaySchemeId: Type.String(),
        EffectiveDate: Type.String({ format: 'date' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/HolidayScheme/:HolidaySchemeId/:EffectiveDate',
    tbValidator(
      'param',
      Type.Object({
        EmployerId: Type.String(),
        HolidaySchemeId: Type.String(),
        EffectiveDate: Type.String({ format: 'date' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/HolidayScheme/:HolidaySchemeId/:EffectiveDate',
    tbValidator(
      'param',
      Type.Object({
        EmployerId: Type.String(),
        HolidaySchemeId: Type.String(),
        EffectiveDate: Type.String({ format: 'date' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/HolidaySchemes',
    tbValidator('param', Type.Object({ EmployerId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Employer/:EmployerId/HolidaySchemes',
    tbValidator('param', Type.Object({ EmployerId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    tbValidator('json', HolidaySchemeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/HolidaySchemes/Tag/:TagId',
    tbValidator('param', Type.Object({ EmployerId: Type.String(), TagId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/HolidaySchemes/Tags',
    tbValidator('param', Type.Object({ EmployerId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/HolidaySchemes/:EffectiveDate',
    tbValidator(
      'param',
      Type.Object({ EmployerId: Type.String(), EffectiveDate: Type.String({ format: 'date' }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/JournalInstruction/:JournalInstructionId',
    tbValidator(
      'param',
      Type.Object({ EmployerId: Type.String(), JournalInstructionId: Type.String() }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/JournalInstruction/:JournalInstructionId',
    tbValidator(
      'param',
      Type.Object({ EmployerId: Type.String(), JournalInstructionId: Type.String() }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/JournalInstruction/:JournalInstructionId',
    tbValidator(
      'param',
      Type.Object({ EmployerId: Type.String(), JournalInstructionId: Type.String() }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/JournalInstructions',
    tbValidator('param', Type.Object({ EmployerId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Employer/:EmployerId/JournalInstructions',
    tbValidator('param', Type.Object({ EmployerId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/JournalLine/:JournalLineId',
    tbValidator('param', Type.Object({ EmployerId: Type.String(), JournalLineId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/JournalLine/:JournalLineId/Tag/:TagId',
    tbValidator(
      'param',
      Type.Object({
        EmployerId: Type.String(),
        JournalLineId: Type.String(),
        TagId: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/JournalLine/:JournalLineId/Tag/:TagId',
    tbValidator(
      'param',
      Type.Object({
        EmployerId: Type.String(),
        JournalLineId: Type.String(),
        TagId: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/JournalLine/:JournalLineId/Tag/:TagId',
    tbValidator(
      'param',
      Type.Object({
        EmployerId: Type.String(),
        JournalLineId: Type.String(),
        TagId: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/JournalLine/:JournalLineId/Tags',
    tbValidator('param', Type.Object({ EmployerId: Type.String(), JournalLineId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/JournalLines',
    tbValidator('param', Type.Object({ EmployerId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/JournalLines/Tag/:TagId',
    tbValidator('param', Type.Object({ EmployerId: Type.String(), TagId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/JournalLines/Tags',
    tbValidator('param', Type.Object({ EmployerId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/NominalCode/:NominalCodeId',
    tbValidator('param', Type.Object({ EmployerId: Type.String(), NominalCodeId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/NominalCode/:NominalCodeId',
    tbValidator('param', Type.Object({ EmployerId: Type.String(), NominalCodeId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    tbValidator('json', NominalCodeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/NominalCode/:NominalCodeId',
    tbValidator('param', Type.Object({ EmployerId: Type.String(), NominalCodeId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/NominalCode/:NominalCodeId/PayCodes',
    tbValidator('param', Type.Object({ EmployerId: Type.String(), NominalCodeId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/NominalCodes',
    tbValidator('param', Type.Object({ EmployerId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Employer/:EmployerId/NominalCodes',
    tbValidator('param', Type.Object({ EmployerId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    tbValidator('json', NominalCodeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PayCode/:PayCodeId',
    tbValidator('param', Type.Object({ EmployerId: Type.String(), PayCodeId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/PayCode/:PayCodeId',
    tbValidator('param', Type.Object({ EmployerId: Type.String(), PayCodeId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    tbValidator('json', PayCodeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/PayCode/:PayCodeId',
    tbValidator('param', Type.Object({ EmployerId: Type.String(), PayCodeId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/Employer/:EmployerId/PayCode/:PayCodeId',
    tbValidator('param', Type.Object({ EmployerId: Type.String(), PayCodeId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    tbValidator('json', PayCodeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PayCode/:PayCodeId/Revision/:RevisionNumber',
    tbValidator(
      'param',
      Type.Object({
        EmployerId: Type.String(),
        PayCodeId: Type.String(),
        RevisionNumber: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/PayCode/:PayCodeId/Revision/:RevisionNumber',
    tbValidator(
      'param',
      Type.Object({
        EmployerId: Type.String(),
        PayCodeId: Type.String(),
        RevisionNumber: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PayCode/:PayCodeId/Revisions',
    tbValidator('param', Type.Object({ EmployerId: Type.String(), PayCodeId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PayCode/:PayCodeId/Tag/:TagId',
    tbValidator(
      'param',
      Type.Object({ EmployerId: Type.String(), PayCodeId: Type.String(), TagId: Type.String() }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/PayCode/:PayCodeId/Tag/:TagId',
    tbValidator(
      'param',
      Type.Object({ EmployerId: Type.String(), PayCodeId: Type.String(), TagId: Type.String() }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/PayCode/:PayCodeId/Tag/:TagId',
    tbValidator(
      'param',
      Type.Object({ EmployerId: Type.String(), PayCodeId: Type.String(), TagId: Type.String() }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PayCode/:PayCodeId/Tags',
    tbValidator('param', Type.Object({ EmployerId: Type.String(), PayCodeId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PayCode/:PayCodeId/:EffectiveDate',
    tbValidator(
      'param',
      Type.Object({
        EmployerId: Type.String(),
        PayCodeId: Type.String(),
        EffectiveDate: Type.String({ format: 'date' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/PayCode/:PayCodeId/:EffectiveDate',
    tbValidator(
      'param',
      Type.Object({
        EmployerId: Type.String(),
        PayCodeId: Type.String(),
        EffectiveDate: Type.String({ format: 'date' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PayCodes',
    tbValidator('param', Type.Object({ EmployerId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Employer/:EmployerId/PayCodes',
    tbValidator('param', Type.Object({ EmployerId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    tbValidator('json', PayCodeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PayCodes/Tag/:TagId',
    tbValidator('param', Type.Object({ EmployerId: Type.String(), TagId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PayCodes/Tags',
    tbValidator('param', Type.Object({ EmployerId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PayCodes/:EffectiveDate',
    tbValidator(
      'param',
      Type.Object({ EmployerId: Type.String(), EffectiveDate: Type.String({ format: 'date' }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId',
    tbValidator('param', Type.Object({ EmployerId: Type.String(), PayScheduleId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId',
    tbValidator('param', Type.Object({ EmployerId: Type.String(), PayScheduleId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    tbValidator('json', PayScheduleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId',
    tbValidator('param', Type.Object({ EmployerId: Type.String(), PayScheduleId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/Employees',
    tbValidator('param', Type.Object({ EmployerId: Type.String(), PayScheduleId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/Employees/:EffectiveDate',
    tbValidator(
      'param',
      Type.Object({
        EmployerId: Type.String(),
        PayScheduleId: Type.String(),
        EffectiveDate: Type.String({ format: 'date' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/PayRun/:PayRunId',
    tbValidator(
      'param',
      Type.Object({
        EmployerId: Type.String(),
        PayScheduleId: Type.String(),
        PayRunId: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/PayRun/:PayRunId',
    tbValidator(
      'param',
      Type.Object({
        EmployerId: Type.String(),
        PayScheduleId: Type.String(),
        PayRunId: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/PayRun/:PayRunId/AEAssessments',
    tbValidator(
      'param',
      Type.Object({
        EmployerId: Type.String(),
        PayScheduleId: Type.String(),
        PayRunId: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/PayRun/:PayRunId/Commentaries',
    tbValidator(
      'param',
      Type.Object({
        EmployerId: Type.String(),
        PayScheduleId: Type.String(),
        PayRunId: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/PayRun/:PayRunId/Employee/:EmployeeId',
    tbValidator(
      'param',
      Type.Object({
        EmployerId: Type.String(),
        PayScheduleId: Type.String(),
        PayRunId: Type.String(),
        EmployeeId: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/PayRun/:PayRunId/Employee/:EmployeeId/Commentary',
    tbValidator(
      'param',
      Type.Object({
        EmployerId: Type.String(),
        PayScheduleId: Type.String(),
        PayRunId: Type.String(),
        EmployeeId: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/PayRun/:PayRunId/Employees',
    tbValidator(
      'param',
      Type.Object({
        EmployerId: Type.String(),
        PayScheduleId: Type.String(),
        PayRunId: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/PayRun/:PayRunId/JournalLines',
    tbValidator(
      'param',
      Type.Object({
        EmployerId: Type.String(),
        PayScheduleId: Type.String(),
        PayRunId: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/PayRun/:PayRunId/PayLines',
    tbValidator(
      'param',
      Type.Object({
        EmployerId: Type.String(),
        PayScheduleId: Type.String(),
        PayRunId: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/PayRun/:PayRunId/ReportLines',
    tbValidator(
      'param',
      Type.Object({
        EmployerId: Type.String(),
        PayScheduleId: Type.String(),
        PayRunId: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/PayRun/:PayRunId/Tag/:TagId',
    tbValidator(
      'param',
      Type.Object({
        EmployerId: Type.String(),
        PayScheduleId: Type.String(),
        PayRunId: Type.String(),
        TagId: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/PayRun/:PayRunId/Tag/:TagId',
    tbValidator(
      'param',
      Type.Object({
        EmployerId: Type.String(),
        PayScheduleId: Type.String(),
        PayRunId: Type.String(),
        TagId: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/PayRun/:PayRunId/Tag/:TagId',
    tbValidator(
      'param',
      Type.Object({
        EmployerId: Type.String(),
        PayScheduleId: Type.String(),
        PayRunId: Type.String(),
        TagId: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/PayRun/:PayRunId/Tags',
    tbValidator(
      'param',
      Type.Object({
        EmployerId: Type.String(),
        PayScheduleId: Type.String(),
        PayRunId: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/PayRuns',
    tbValidator('param', Type.Object({ EmployerId: Type.String(), PayScheduleId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/PayRuns/Tag/:TagId',
    tbValidator(
      'param',
      Type.Object({
        EmployerId: Type.String(),
        PayScheduleId: Type.String(),
        TagId: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/PayRuns/Tags',
    tbValidator('param', Type.Object({ EmployerId: Type.String(), PayScheduleId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/Tag/:TagId',
    tbValidator(
      'param',
      Type.Object({
        EmployerId: Type.String(),
        PayScheduleId: Type.String(),
        TagId: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/Tag/:TagId',
    tbValidator(
      'param',
      Type.Object({
        EmployerId: Type.String(),
        PayScheduleId: Type.String(),
        TagId: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/Tag/:TagId',
    tbValidator(
      'param',
      Type.Object({
        EmployerId: Type.String(),
        PayScheduleId: Type.String(),
        TagId: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/Tags',
    tbValidator('param', Type.Object({ EmployerId: Type.String(), PayScheduleId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PaySchedules',
    tbValidator('param', Type.Object({ EmployerId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Employer/:EmployerId/PaySchedules',
    tbValidator('param', Type.Object({ EmployerId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    tbValidator('json', PayScheduleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PaySchedules/Tag/:TagId',
    tbValidator('param', Type.Object({ EmployerId: Type.String(), TagId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PaySchedules/Tags',
    tbValidator('param', Type.Object({ EmployerId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Pension/:PensionId',
    tbValidator('param', Type.Object({ EmployerId: Type.String(), PensionId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/Pension/:PensionId',
    tbValidator('param', Type.Object({ EmployerId: Type.String(), PensionId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    tbValidator('json', PensionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/Pension/:PensionId',
    tbValidator('param', Type.Object({ EmployerId: Type.String(), PensionId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/Employer/:EmployerId/Pension/:PensionId',
    tbValidator('param', Type.Object({ EmployerId: Type.String(), PensionId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    tbValidator('json', PensionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Pension/:PensionId/Revision/:RevisionNumber',
    tbValidator(
      'param',
      Type.Object({
        EmployerId: Type.String(),
        PensionId: Type.String(),
        RevisionNumber: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/Pension/:PensionId/Revision/:RevisionNumber',
    tbValidator(
      'param',
      Type.Object({
        EmployerId: Type.String(),
        PensionId: Type.String(),
        RevisionNumber: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Pension/:PensionId/Revisions',
    tbValidator('param', Type.Object({ EmployerId: Type.String(), PensionId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Pension/:PensionId/:EffectiveDate',
    tbValidator(
      'param',
      Type.Object({
        EmployerId: Type.String(),
        PensionId: Type.String(),
        EffectiveDate: Type.String({ format: 'date' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/Pension/:PensionId/:EffectiveDate',
    tbValidator(
      'param',
      Type.Object({
        EmployerId: Type.String(),
        PensionId: Type.String(),
        EffectiveDate: Type.String({ format: 'date' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Pensions',
    tbValidator('param', Type.Object({ EmployerId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Employer/:EmployerId/Pensions',
    tbValidator('param', Type.Object({ EmployerId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    tbValidator('json', PensionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Pensions/:EffectiveDate',
    tbValidator(
      'param',
      Type.Object({ EmployerId: Type.String(), EffectiveDate: Type.String({ format: 'date' }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/ReportLine/:ReportLineId',
    tbValidator('param', Type.Object({ EmployerId: Type.String(), ReportLineId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/ReportLines',
    tbValidator('param', Type.Object({ EmployerId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/ReportingInstruction/:ReportingInstructionId',
    tbValidator(
      'param',
      Type.Object({ EmployerId: Type.String(), ReportingInstructionId: Type.String() }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/ReportingInstruction/:ReportingInstructionId',
    tbValidator(
      'param',
      Type.Object({ EmployerId: Type.String(), ReportingInstructionId: Type.String() }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    tbValidator('json', ReportingInstructionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/ReportingInstruction/:ReportingInstructionId',
    tbValidator(
      'param',
      Type.Object({ EmployerId: Type.String(), ReportingInstructionId: Type.String() }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/ReportingInstructions',
    tbValidator('param', Type.Object({ EmployerId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Employer/:EmployerId/ReportingInstructions',
    tbValidator('param', Type.Object({ EmployerId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    tbValidator('json', ReportingInstructionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Revision/:RevisionNumber',
    tbValidator('param', Type.Object({ EmployerId: Type.String(), RevisionNumber: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/Revision/:RevisionNumber',
    tbValidator('param', Type.Object({ EmployerId: Type.String(), RevisionNumber: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Revision/:RevisionNumber/Summary',
    tbValidator('param', Type.Object({ EmployerId: Type.String(), RevisionNumber: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Revisions',
    tbValidator('param', Type.Object({ EmployerId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Revisions/Summary',
    tbValidator('param', Type.Object({ EmployerId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/RtiTransaction/:RtiTransactionId',
    tbValidator(
      'param',
      Type.Object({ EmployerId: Type.String(), RtiTransactionId: Type.String() }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/RtiTransaction/:RtiTransactionId',
    tbValidator(
      'param',
      Type.Object({ EmployerId: Type.String(), RtiTransactionId: Type.String() }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/RtiTransaction/:RtiTransactionId/Summary',
    tbValidator(
      'param',
      Type.Object({ EmployerId: Type.String(), RtiTransactionId: Type.String() }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/RtiTransaction/:RtiTransactionId/Tag/:TagId',
    tbValidator(
      'param',
      Type.Object({
        EmployerId: Type.String(),
        RtiTransactionId: Type.String(),
        TagId: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/RtiTransaction/:RtiTransactionId/Tag/:TagId',
    tbValidator(
      'param',
      Type.Object({
        EmployerId: Type.String(),
        RtiTransactionId: Type.String(),
        TagId: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/RtiTransaction/:RtiTransactionId/Tag/:TagId',
    tbValidator(
      'param',
      Type.Object({
        EmployerId: Type.String(),
        RtiTransactionId: Type.String(),
        TagId: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/RtiTransaction/:RtiTransactionId/Tags',
    tbValidator(
      'param',
      Type.Object({ EmployerId: Type.String(), RtiTransactionId: Type.String() }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/RtiTransactions',
    tbValidator('param', Type.Object({ EmployerId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/RtiTransactions/Summary',
    tbValidator('param', Type.Object({ EmployerId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/RtiTransactions/Tag/:TagId',
    tbValidator('param', Type.Object({ EmployerId: Type.String(), TagId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/RtiTransactions/Tags',
    tbValidator('param', Type.Object({ EmployerId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Secret/:SecretId',
    tbValidator('param', Type.Object({ EmployerId: Type.String(), SecretId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/Secret/:SecretId',
    tbValidator('param', Type.Object({ EmployerId: Type.String(), SecretId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/Secret/:SecretId',
    tbValidator('param', Type.Object({ EmployerId: Type.String(), SecretId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Secrets',
    tbValidator('param', Type.Object({ EmployerId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Employer/:EmployerId/Secrets',
    tbValidator('param', Type.Object({ EmployerId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/SubContractor/:SubContractorId',
    tbValidator(
      'param',
      Type.Object({ EmployerId: Type.String(), SubContractorId: Type.String() }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/SubContractor/:SubContractorId',
    tbValidator(
      'param',
      Type.Object({ EmployerId: Type.String(), SubContractorId: Type.String() }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    tbValidator('json', SubContractorSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/SubContractor/:SubContractorId',
    tbValidator(
      'param',
      Type.Object({ EmployerId: Type.String(), SubContractorId: Type.String() }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/Employer/:EmployerId/SubContractor/:SubContractorId',
    tbValidator(
      'param',
      Type.Object({ EmployerId: Type.String(), SubContractorId: Type.String() }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    tbValidator('json', SubContractorSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/CisInstruction/:CisInstructionId',
    tbValidator(
      'param',
      Type.Object({
        EmployerId: Type.String(),
        SubContractorId: Type.String(),
        CisInstructionId: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/CisInstruction/:CisInstructionId',
    tbValidator(
      'param',
      Type.Object({
        EmployerId: Type.String(),
        SubContractorId: Type.String(),
        CisInstructionId: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    tbValidator('json', CisInstructionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/CisInstruction/:CisInstructionId',
    tbValidator(
      'param',
      Type.Object({
        EmployerId: Type.String(),
        SubContractorId: Type.String(),
        CisInstructionId: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/CisInstruction/:CisInstructionId',
    tbValidator(
      'param',
      Type.Object({
        EmployerId: Type.String(),
        SubContractorId: Type.String(),
        CisInstructionId: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/CisInstruction/:CisInstructionId/Tag/:TagId',
    tbValidator(
      'param',
      Type.Object({
        EmployerId: Type.String(),
        SubContractorId: Type.String(),
        CisInstructionId: Type.String(),
        TagId: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/CisInstruction/:CisInstructionId/Tag/:TagId',
    tbValidator(
      'param',
      Type.Object({
        EmployerId: Type.String(),
        SubContractorId: Type.String(),
        CisInstructionId: Type.String(),
        TagId: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/CisInstruction/:CisInstructionId/Tag/:TagId',
    tbValidator(
      'param',
      Type.Object({
        EmployerId: Type.String(),
        SubContractorId: Type.String(),
        CisInstructionId: Type.String(),
        TagId: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/CisInstruction/:CisInstructionId/Tags',
    tbValidator(
      'param',
      Type.Object({
        EmployerId: Type.String(),
        SubContractorId: Type.String(),
        CisInstructionId: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/CisInstructions',
    tbValidator(
      'param',
      Type.Object({ EmployerId: Type.String(), SubContractorId: Type.String() }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/CisInstructions',
    tbValidator(
      'param',
      Type.Object({ EmployerId: Type.String(), SubContractorId: Type.String() }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    tbValidator('json', CisInstructionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/CisInstructions/Tag/:TagId',
    tbValidator(
      'param',
      Type.Object({
        EmployerId: Type.String(),
        SubContractorId: Type.String(),
        TagId: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/CisInstructions/Tags',
    tbValidator(
      'param',
      Type.Object({ EmployerId: Type.String(), SubContractorId: Type.String() }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/CisLine/:CisLineId',
    tbValidator(
      'param',
      Type.Object({
        EmployerId: Type.String(),
        SubContractorId: Type.String(),
        CisLineId: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/CisLine/:CisLineId',
    tbValidator(
      'param',
      Type.Object({
        EmployerId: Type.String(),
        SubContractorId: Type.String(),
        CisLineId: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/CisLine/:CisLineId/Tag/:TagId',
    tbValidator(
      'param',
      Type.Object({
        EmployerId: Type.String(),
        SubContractorId: Type.String(),
        CisLineId: Type.String(),
        TagId: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/CisLine/:CisLineId/Tag/:TagId',
    tbValidator(
      'param',
      Type.Object({
        EmployerId: Type.String(),
        SubContractorId: Type.String(),
        CisLineId: Type.String(),
        TagId: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/CisLine/:CisLineId/Tag/:TagId',
    tbValidator(
      'param',
      Type.Object({
        EmployerId: Type.String(),
        SubContractorId: Type.String(),
        CisLineId: Type.String(),
        TagId: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/CisLine/:CisLineId/Tags',
    tbValidator(
      'param',
      Type.Object({
        EmployerId: Type.String(),
        SubContractorId: Type.String(),
        CisLineId: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/CisLines',
    tbValidator(
      'param',
      Type.Object({ EmployerId: Type.String(), SubContractorId: Type.String() }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/CisLines/Tag/:TagId',
    tbValidator(
      'param',
      Type.Object({
        EmployerId: Type.String(),
        SubContractorId: Type.String(),
        TagId: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/CisLines/Tags',
    tbValidator(
      'param',
      Type.Object({ EmployerId: Type.String(), SubContractorId: Type.String() }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/JournalLines',
    tbValidator(
      'param',
      Type.Object({ EmployerId: Type.String(), SubContractorId: Type.String() }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/Revision/:RevisionNumber',
    tbValidator(
      'param',
      Type.Object({
        EmployerId: Type.String(),
        SubContractorId: Type.String(),
        RevisionNumber: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/Revision/:RevisionNumber',
    tbValidator(
      'param',
      Type.Object({
        EmployerId: Type.String(),
        SubContractorId: Type.String(),
        RevisionNumber: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/Revisions',
    tbValidator(
      'param',
      Type.Object({ EmployerId: Type.String(), SubContractorId: Type.String() }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/Tag/:TagId',
    tbValidator(
      'param',
      Type.Object({
        EmployerId: Type.String(),
        SubContractorId: Type.String(),
        TagId: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/Tag/:TagId',
    tbValidator(
      'param',
      Type.Object({
        EmployerId: Type.String(),
        SubContractorId: Type.String(),
        TagId: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/Tag/:TagId',
    tbValidator(
      'param',
      Type.Object({
        EmployerId: Type.String(),
        SubContractorId: Type.String(),
        TagId: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/Tag/:TagId/:EffectiveDate',
    tbValidator(
      'param',
      Type.Object({
        EmployerId: Type.String(),
        SubContractorId: Type.String(),
        TagId: Type.String(),
        EffectiveDate: Type.String({ format: 'date' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/Tags',
    tbValidator(
      'param',
      Type.Object({ EmployerId: Type.String(), SubContractorId: Type.String() }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/Tags/:EffectiveDate',
    tbValidator(
      'param',
      Type.Object({
        EmployerId: Type.String(),
        SubContractorId: Type.String(),
        EffectiveDate: Type.String({ format: 'date' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/:EffectiveDate',
    tbValidator(
      'param',
      Type.Object({
        EmployerId: Type.String(),
        SubContractorId: Type.String(),
        EffectiveDate: Type.String({ format: 'date' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/:EffectiveDate',
    tbValidator(
      'param',
      Type.Object({
        EmployerId: Type.String(),
        SubContractorId: Type.String(),
        EffectiveDate: Type.String({ format: 'date' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/SubContractors',
    tbValidator('param', Type.Object({ EmployerId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Employer/:EmployerId/SubContractors',
    tbValidator('param', Type.Object({ EmployerId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    tbValidator('json', SubContractorSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/SubContractors/Tag/:TagId',
    tbValidator('param', Type.Object({ EmployerId: Type.String(), TagId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/SubContractors/Tags',
    tbValidator('param', Type.Object({ EmployerId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/SubContractors/:EffectiveDate',
    tbValidator(
      'param',
      Type.Object({ EmployerId: Type.String(), EffectiveDate: Type.String({ format: 'date' }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Summary',
    tbValidator('param', Type.Object({ EmployerId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Tag/:TagId',
    tbValidator('param', Type.Object({ EmployerId: Type.String(), TagId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/Tag/:TagId',
    tbValidator('param', Type.Object({ EmployerId: Type.String(), TagId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/Tag/:TagId',
    tbValidator('param', Type.Object({ EmployerId: Type.String(), TagId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Tag/:TagId/:EffectiveDate',
    tbValidator(
      'param',
      Type.Object({
        EmployerId: Type.String(),
        TagId: Type.String(),
        EffectiveDate: Type.String({ format: 'date' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Tags',
    tbValidator('param', Type.Object({ EmployerId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Tags/:EffectiveDate',
    tbValidator(
      'param',
      Type.Object({ EmployerId: Type.String(), EffectiveDate: Type.String({ format: 'date' }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/ThirdPartyTransaction/:ThirdPartyTransactionId',
    tbValidator(
      'param',
      Type.Object({ EmployerId: Type.String(), ThirdPartyTransactionId: Type.String() }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/ThirdPartyTransaction/:ThirdPartyTransactionId',
    tbValidator(
      'param',
      Type.Object({ EmployerId: Type.String(), ThirdPartyTransactionId: Type.String() }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/ThirdPartyTransaction/:ThirdPartyTransactionId/Tag/:TagId',
    tbValidator(
      'param',
      Type.Object({
        EmployerId: Type.String(),
        ThirdPartyTransactionId: Type.String(),
        TagId: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/ThirdPartyTransaction/:ThirdPartyTransactionId/Tag/:TagId',
    tbValidator(
      'param',
      Type.Object({
        EmployerId: Type.String(),
        ThirdPartyTransactionId: Type.String(),
        TagId: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/ThirdPartyTransaction/:ThirdPartyTransactionId/Tag/:TagId',
    tbValidator(
      'param',
      Type.Object({
        EmployerId: Type.String(),
        ThirdPartyTransactionId: Type.String(),
        TagId: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/ThirdPartyTransaction/:ThirdPartyTransactionId/Tags',
    tbValidator(
      'param',
      Type.Object({ EmployerId: Type.String(), ThirdPartyTransactionId: Type.String() }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/ThirdPartyTransactions',
    tbValidator('param', Type.Object({ EmployerId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/ThirdPartyTransactions/Tag/:TagId',
    tbValidator('param', Type.Object({ EmployerId: Type.String(), TagId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/ThirdPartyTransactions/Tags',
    tbValidator('param', Type.Object({ EmployerId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/:EffectiveDate',
    tbValidator(
      'param',
      Type.Object({ EmployerId: Type.String(), EffectiveDate: Type.String({ format: 'date' }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/:EffectiveDate',
    tbValidator(
      'param',
      Type.Object({ EmployerId: Type.String(), EffectiveDate: Type.String({ format: 'date' }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/:EffectiveDate/Summary',
    tbValidator(
      'param',
      Type.Object({ EmployerId: Type.String(), EffectiveDate: Type.String({ format: 'date' }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
