import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AEAssessmentSchema = z.object({
  AEAssessment: z
    .object({
      Age: z.int32().meta({ description: "The a e assessments' age" }).exactOptional(),
      AssessmentCode: z
        .enum(['Excluded', 'EligibleJobHolder', 'NonEligibleJobHolder', 'EntitledWorker'])
        .meta({ description: "The a e assessments' assessment code" })
        .exactOptional(),
      AssessmentDate: z.iso
        .date()
        .meta({ description: "The a e assessments' assessment date" })
        .exactOptional(),
      AssessmentEvent: z
        .enum([
          'NonEnrolmentEvent',
          'AutomaticEnrolment',
          'OptIn',
          'VoluntaryJoiner',
          'ContractualEnrolment',
        ])
        .meta({ description: "The a e assessments' assessment event" })
        .exactOptional(),
      AssessmentOverride: z
        .enum([
          'None',
          'OptOut',
          'OptIn',
          'VoluntaryJoiner',
          'ContractualPension',
          'CeasedMembership',
          'Leaver',
          'Excluded',
        ])
        .meta({ description: "The a e assessments' assessment override" })
        .exactOptional(),
      AssessmentResult: z
        .enum(['Inconclusive', 'NoChange', 'Enrol', 'Exit'])
        .meta({ description: "The a e assessments' assessment result" })
        .exactOptional(),
      IsMemberOfAlternativePensionScheme: z
        .boolean()
        .meta({ description: "The a e assessments' is member of alternative pension scheme" })
        .exactOptional(),
      OptOutWindowEndDate: z.iso
        .date()
        .meta({ description: "The a e assessments' opt out window end date" })
        .exactOptional(),
      QualifyingEarnings: z
        .number()
        .meta({ description: "The a e assessments' qualifying earnings" })
        .exactOptional(),
      ReenrolmentDate: z.iso
        .date()
        .meta({ description: "The a e assessments' reenrolment date" })
        .exactOptional(),
      StatePensionAge: z
        .int32()
        .meta({ description: "The a e assessments' state pension age" })
        .exactOptional(),
      StatePensionDate: z.iso
        .date()
        .meta({ description: "The a e assessments' state pension date" })
        .exactOptional(),
      TaxPeriod: z.int32().meta({ description: "The a e assessments' tax period" }).exactOptional(),
      TaxYear: z.int32().meta({ description: "The a e assessments' tax year" }).exactOptional(),
    })
    .exactOptional(),
})

export type AEAssessment = z.infer<typeof AEAssessmentSchema>

export const ApplicationSecretSchema = z.any()

export type ApplicationSecret = z.infer<typeof ApplicationSecretSchema>

export const BatchItemBaseSchema = z.object({
  BatchItemBase: z
    .object({
      '@Href': z.string().meta({ description: "The batch item bases' href" }).exactOptional(),
    })
    .exactOptional(),
})

export type BatchItemBase = z.infer<typeof BatchItemBaseSchema>

export const BatchJobInstructionSchema = z.object({
  BatchJobInstruction: z
    .object({
      HoldingDate: z.iso
        .datetime({ offset: true })
        .meta({ description: "The batch job instructions' holding date" })
        .exactOptional(),
      Instructions: z
        .object({
          DELETE: z
            .array(
              z.object({
                '@Href': z
                  .string()
                  .meta({ description: "The batch item bases' href" })
                  .exactOptional(),
              }),
            )
            .exactOptional(),
        })
        .meta({ description: "The batch job instructions' instructions" })
        .exactOptional(),
      ValidateOnly: z
        .boolean()
        .meta({ description: "The batch job instructions' validate only" })
        .exactOptional(),
    })
    .exactOptional(),
})

export type BatchJobInstruction = z.infer<typeof BatchJobInstructionSchema>

export const CisInstructionSchema = z.object({
  CisInstruction: z
    .object({
      CisLineTag: z
        .string()
        .meta({ description: "The cis instructions' cis line tag" })
        .exactOptional(),
      CisLineType: z
        .string()
        .meta({ description: "The cis instructions' cis line type" })
        .exactOptional(),
      Description: z
        .string()
        .meta({ description: "The cis instructions' description" })
        .exactOptional(),
      PayFrequency: z
        .enum(['Monthly', 'Weekly'])
        .meta({ description: "The cis instructions' pay frequency" })
        .exactOptional(),
      PeriodEnd: z
        .int32()
        .meta({ description: "The cis instructions' period end" })
        .exactOptional(),
      PeriodStart: z
        .int32()
        .meta({ description: "The cis instructions' period start" })
        .exactOptional(),
      TaxYearEnd: z
        .int32()
        .meta({ description: "The cis instructions' tax year end" })
        .exactOptional(),
      TaxYearStart: z
        .int32()
        .meta({ description: "The cis instructions' tax year start" })
        .exactOptional(),
      UOM: z
        .enum(['NotSet', 'Minute', 'Hour', 'Day', 'Week', 'Month', 'Year', 'Unit'])
        .meta({ description: "The cis instructions' u o m" })
        .exactOptional(),
      Units: z.number().meta({ description: "The cis instructions' units" }).exactOptional(),
      VAT: z.number().meta({ description: "The cis instructions' v a t" }).exactOptional(),
      Value: z.number().meta({ description: "The cis instructions' value" }).exactOptional(),
    })
    .exactOptional(),
})

export type CisInstruction = z.infer<typeof CisInstructionSchema>

export const CisJobInstructionBaseSchema = z.object({
  CisJobInstructionBase: z
    .object({
      Employer: z
        .object({
          '@href': z.string().meta({ description: "The links' href" }).exactOptional(),
          '@rel': z.string().meta({ description: "The links' target type" }).exactOptional(),
          '@title': z.string().meta({ description: "The links' title" }).exactOptional(),
        })
        .meta({ description: "The cis job instruction bases' employer" })
        .exactOptional(),
      HoldingDate: z.iso
        .datetime({ offset: true })
        .meta({ description: "The cis job instruction bases' holding date" })
        .exactOptional(),
      SubContractors: z
        .object({
          SubContractor: z
            .array(
              z.object({
                '@href': z.string().meta({ description: "The links' href" }).exactOptional(),
                '@rel': z.string().meta({ description: "The links' target type" }).exactOptional(),
                '@title': z.string().meta({ description: "The links' title" }).exactOptional(),
              }),
            )
            .exactOptional(),
        })
        .meta({ description: "The cis job instruction bases' sub contractors" })
        .exactOptional(),
    })
    .exactOptional(),
})

export type CisJobInstructionBase = z.infer<typeof CisJobInstructionBaseSchema>

export const CisLineSchema = z.object({
  CisLine: z
    .object({
      CisDeduction: z
        .number()
        .meta({ description: "The cis lines' cis deduction" })
        .exactOptional(),
      CisLineType: z.string().meta({ description: "The cis lines' cis line type" }).exactOptional(),
      Description: z.string().meta({ description: "The cis lines' description" }).exactOptional(),
      Generated: z.iso
        .datetime({ offset: true })
        .meta({ description: "The cis lines' generated" })
        .exactOptional(),
      GrossPay: z.number().meta({ description: "The cis lines' gross pay" }).exactOptional(),
      NominalCodeKey: z
        .string()
        .meta({ description: "The cis lines' nominal code key" })
        .exactOptional(),
      PayFrequency: z
        .enum(['Monthly', 'Weekly'])
        .meta({ description: "The cis lines' pay frequency" })
        .exactOptional(),
      TaxMonth: z.int32().meta({ description: "The cis lines' tax month" }).exactOptional(),
      TaxPeriod: z.int32().meta({ description: "The cis lines' tax period" }).exactOptional(),
      TaxTreatment: z
        .enum(['Taxable', 'NonTaxable', 'Notional', 'Materials'])
        .meta({ description: "The cis lines' tax treatment" })
        .exactOptional(),
      TaxYear: z.int32().meta({ description: "The cis lines' tax year" }).exactOptional(),
      UOM: z
        .enum(['NotSet', 'Minute', 'Hour', 'Day', 'Week', 'Month', 'Year', 'Unit'])
        .meta({ description: "The cis lines' u o m" })
        .exactOptional(),
      UnitRate: z.number().meta({ description: "The cis lines' unit rate" }).exactOptional(),
      Units: z.number().meta({ description: "The cis lines' units" }).exactOptional(),
      VAT: z.number().meta({ description: "The cis lines' v a t" }).exactOptional(),
    })
    .exactOptional(),
})

export type CisLine = z.infer<typeof CisLineSchema>

export const CisLineTypeSchema = z.object({
  CisLineType: z
    .object({
      Description: z
        .string()
        .meta({ description: "The cis line types' description" })
        .exactOptional(),
      LineType: z.string().meta({ description: "The cis line types' line type" }).exactOptional(),
      NominalCode: z
        .object({
          '@href': z.string().meta({ description: "The links' href" }).exactOptional(),
          '@rel': z.string().meta({ description: "The links' target type" }).exactOptional(),
          '@title': z.string().meta({ description: "The links' title" }).exactOptional(),
        })
        .meta({ description: "The cis line types' nominal code" })
        .exactOptional(),
      TaxTreatment: z
        .enum(['Taxable', 'NonTaxable', 'Notional', 'Materials'])
        .meta({ description: "The cis line types' tax treatment" })
        .exactOptional(),
    })
    .exactOptional(),
})

export type CisLineType = z.infer<typeof CisLineTypeSchema>

export const CisTransactionSchema = z.object({
  CisTransaction: z
    .object({
      CisMessageType: z
        .enum(['Verification', 'Return'])
        .meta({ description: "The cis transactions' cis message type" })
        .exactOptional(),
      EmployerCore: z
        .object({
          '@href': z.string().meta({ description: "The links' href" }).exactOptional(),
          '@rel': z.string().meta({ description: "The links' target type" }).exactOptional(),
          '@title': z.string().meta({ description: "The links' title" }).exactOptional(),
        })
        .meta({ description: "The cis transactions' employer core" })
        .exactOptional(),
      RequestData: z
        .string()
        .meta({ description: "The cis transactions' request data" })
        .exactOptional(),
      ResponseData: z
        .string()
        .meta({ description: "The cis transactions' response data" })
        .exactOptional(),
      TaxYear: z.int32().meta({ description: "The cis transactions' tax year" }).exactOptional(),
      Timestamp: z.iso
        .datetime({ offset: true })
        .meta({ description: "The cis transactions' timestamp" })
        .exactOptional(),
      TransactionStatus: z
        .enum(['New', 'RequestGenerated', 'CompletedWithError', 'CompletedWithSuccess', 'TimeOut'])
        .meta({ description: "The cis transactions' transaction status" })
        .exactOptional(),
      TransmissionDate: z.iso
        .datetime({ offset: true })
        .meta({ description: "The cis transactions' transmission date" })
        .exactOptional(),
    })
    .exactOptional(),
})

export type CisTransaction = z.infer<typeof CisTransactionSchema>

export const CommentarySchema = z.object({
  Commentary: z
    .object({
      Created: z.iso
        .datetime({ offset: true })
        .meta({ description: "The commentarys' created" })
        .exactOptional(),
      Detail: z.string().meta({ description: "The commentarys' detail" }).exactOptional(),
      Employee: z
        .object({
          '@href': z.string().meta({ description: "The links' href" }).exactOptional(),
          '@rel': z.string().meta({ description: "The links' target type" }).exactOptional(),
          '@title': z.string().meta({ description: "The links' title" }).exactOptional(),
        })
        .meta({ description: "The commentarys' employee" })
        .exactOptional(),
      PayRun: z
        .object({
          '@href': z.string().meta({ description: "The links' href" }).exactOptional(),
          '@rel': z.string().meta({ description: "The links' target type" }).exactOptional(),
          '@title': z.string().meta({ description: "The links' title" }).exactOptional(),
        })
        .meta({ description: "The commentarys' pay run" })
        .exactOptional(),
    })
    .exactOptional(),
})

export type Commentary = z.infer<typeof CommentarySchema>

export const DpsJobInstructionSchema = z.object({
  DpsJobInstruction: z
    .object({
      Apply: z.boolean().meta({ description: "The dps job instructions' apply" }).exactOptional(),
      Employer: z
        .object({
          '@href': z.string().meta({ description: "The links' href" }).exactOptional(),
          '@rel': z.string().meta({ description: "The links' target type" }).exactOptional(),
          '@title': z.string().meta({ description: "The links' title" }).exactOptional(),
        })
        .meta({ description: "The dps job instructions' employer" })
        .exactOptional(),
      FromDate: z.iso
        .date()
        .meta({ description: "The dps job instructions' from date" })
        .exactOptional(),
      HoldingDate: z.iso
        .datetime({ offset: true })
        .meta({ description: "The dps job instructions' holding date" })
        .exactOptional(),
      MessageTypes: z
        .object({ Type: z.array(z.object({})).exactOptional() })
        .meta({ description: "The dps job instructions' message types" })
        .exactOptional(),
      MessagesToProcess: z
        .object({
          Message: z
            .array(
              z.object({
                '@href': z.string().meta({ description: "The links' href" }).exactOptional(),
                '@rel': z.string().meta({ description: "The links' target type" }).exactOptional(),
                '@title': z.string().meta({ description: "The links' title" }).exactOptional(),
              }),
            )
            .exactOptional(),
        })
        .meta({ description: "The dps job instructions' messages to process" })
        .exactOptional(),
      Retrieve: z
        .boolean()
        .meta({ description: "The dps job instructions' retrieve" })
        .exactOptional(),
    })
    .exactOptional(),
})

export type DpsJobInstruction = z.infer<typeof DpsJobInstructionSchema>

export const DpsMessageSchema = z.object({
  DpsMessage: z
    .object({
      FormType: z.string().meta({ description: "The dps messages' form type" }).exactOptional(),
      IssueDate: z.iso.date().meta({ description: "The dps messages' issue date" }).exactOptional(),
      LastUpdated: z.iso
        .datetime({ offset: true })
        .meta({ description: "The dps messages' last updated" })
        .exactOptional(),
      Message: z.string().meta({ description: "The dps messages' message" }).exactOptional(),
      MessageStatus: z
        .enum(['Retrieved', 'Applied', 'Unresolved', 'Ignored', 'Information'])
        .meta({ description: "The dps messages' message status" })
        .exactOptional(),
      MessageType: z
        .string()
        .meta({ description: "The dps messages' message type" })
        .exactOptional(),
      ProcessingResult: z
        .string()
        .meta({ description: "The dps messages' processing result" })
        .exactOptional(),
      RetrieveDate: z.iso
        .datetime({ offset: true })
        .meta({ description: "The dps messages' retrieve date" })
        .exactOptional(),
      SequenceNumber: z
        .int32()
        .meta({ description: "The dps messages' sequence number" })
        .exactOptional(),
    })
    .exactOptional(),
})

export type DpsMessage = z.infer<typeof DpsMessageSchema>

export const EmployeeSchema = z.object({
  Employee: z
    .object({
      AEAssessmentOverride: z
        .enum([
          'None',
          'OptOut',
          'OptIn',
          'VoluntaryJoiner',
          'ContractualPension',
          'CeasedMembership',
          'Leaver',
          'Excluded',
        ])
        .meta({ description: "The employees' a e assessment override" })
        .exactOptional(),
      AEAssessmentOverrideDate: z.iso
        .date()
        .meta({ description: "The employees' a e assessment override date" })
        .exactOptional(),
      AEExclusionReasonCode: z
        .enum([
          'OtherNotKnown',
          'NotAWorker',
          'NotUKWorker',
          'TemporaryUKWorker',
          'OutsideAgeRange',
          'SingleEmployeeDirector',
          'CeasedMembershipWithin12Months',
          'CeasedMembershipBeyond12Months',
          'WorkerWULSWithin12Month',
          'WorkerWULSBeyond12Month',
          'WorkerInNoticePeriod',
          'WorkerTaxProtection',
        ])
        .meta({ description: "The employees' a e exclusion reason code" })
        .exactOptional(),
      AEPostponementDate: z.iso
        .date()
        .meta({ description: "The employees' a e postponement date" })
        .exactOptional(),
      Address: z
        .object({
          Address1: z.string().meta({ description: "The addresss' line 1" }).exactOptional(),
          Address2: z.string().meta({ description: "The addresss' line 2" }).exactOptional(),
          Address3: z.string().meta({ description: "The addresss' line 3" }).exactOptional(),
          Address4: z.string().meta({ description: "The addresss' line 4" }).exactOptional(),
          Country: z.string().meta({ description: "The addresss' country" }).exactOptional(),
          Postcode: z.string().meta({ description: "The addresss' postcode" }).exactOptional(),
        })
        .meta({ description: "The employees' address" })
        .exactOptional(),
      BankAccount: z
        .object({
          AccountName: z
            .string()
            .meta({ description: "The bank accounts' account name" })
            .exactOptional(),
          AccountNumber: z
            .string()
            .meta({ description: "The bank accounts' account number" })
            .exactOptional(),
          BranchName: z
            .string()
            .meta({ description: "The bank accounts' branch name" })
            .exactOptional(),
          Reference: z
            .string()
            .meta({ description: "The bank accounts' reference" })
            .exactOptional(),
          SortCode: z
            .string()
            .meta({ description: "The bank accounts' sort code" })
            .exactOptional(),
        })
        .meta({ description: "The employees' bank account" })
        .exactOptional(),
      Code: z.string().meta({ description: "The employees' code" }).exactOptional(),
      DateOfBirth: z.iso
        .date()
        .meta({ description: "The employees' date of birth" })
        .exactOptional(),
      Deactivated: z.boolean().meta({ description: "The employees' deactivated" }).exactOptional(),
      DirectorshipAppointmentDate: z.iso
        .date()
        .meta({ description: "The employees' directorship appointment date" })
        .exactOptional(),
      EEACitizen: z.boolean().meta({ description: "The employees' e e a citizen" }).exactOptional(),
      EPM6: z.boolean().meta({ description: "The employees' e p m6" }).exactOptional(),
      EffectiveDate: z.iso
        .date()
        .meta({ description: "The employees' effective date" })
        .exactOptional(),
      EmployeePartner: z
        .object({
          FirstName: z
            .string()
            .meta({ description: "The employee partners' first name" })
            .exactOptional(),
          Initials: z
            .string()
            .meta({ description: "The employee partners' initials" })
            .exactOptional(),
          LastName: z
            .string()
            .meta({ description: "The employee partners' last name" })
            .exactOptional(),
          MiddleName: z
            .string()
            .meta({ description: "The employee partners' middle name" })
            .exactOptional(),
          NiNumber: z
            .string()
            .meta({ description: "The employee partners' ni number" })
            .exactOptional(),
        })
        .meta({ description: "The employees' employee partner" })
        .exactOptional(),
      FirstName: z.string().meta({ description: "The employees' the first name" }).exactOptional(),
      Gender: z
        .enum(['Unknown', 'Male', 'Female'])
        .meta({ description: "The employees' gender" })
        .exactOptional(),
      HoursPerWeek: z
        .number()
        .meta({ description: "The employees' hours per week" })
        .exactOptional(),
      Initials: z.string().meta({ description: "The employees' initials" }).exactOptional(),
      IrregularEmployment: z
        .boolean()
        .meta({ description: "The employees' irregular employment" })
        .exactOptional(),
      IsAgencyWorker: z
        .boolean()
        .meta({ description: "The employees' is agency worker" })
        .exactOptional(),
      LastName: z.string().meta({ description: "The employees' last name" }).exactOptional(),
      LeaverReason: z
        .enum([
          'Resigned',
          'Dismissed',
          'Redundant',
          'Retired',
          'Deceased',
          'LegalCustody',
          'Other',
        ])
        .meta({ description: "The employees' leaver reason" })
        .exactOptional(),
      LeavingDate: z.iso
        .date()
        .meta({ description: "The employees' leaving date" })
        .exactOptional(),
      MaritalStatus: z
        .enum(['NotSet', 'Single', 'Married', 'Divorced', 'Widowed'])
        .meta({ description: "The employees' marital status" })
        .exactOptional(),
      MetaData: z.object({}).meta({ description: "The employees' meta data" }).exactOptional(),
      MiddleName: z.string().meta({ description: "The employees' middle name" }).exactOptional(),
      NextRevisionDate: z.iso
        .date()
        .meta({ description: "The employees' next revision date" })
        .exactOptional(),
      NiNumber: z.string().meta({ description: "The employees' ni number" }).exactOptional(),
      NicLiability: z
        .enum([
          'HasOtherJob',
          'IsFemaleEntitledToReducedRate',
          'IsNotLiable',
          'IsContractedOut',
          'IsFullyLiable',
          'IsApprentice',
          'LeaverBeyond6Weeks',
          'PaymentAfterLeavingIrregular',
          'IsFreePortWorker',
          'IsNotLiableForEmployerNi',
        ])
        .meta({ description: "The employees' nic liability" })
        .exactOptional(),
      OffPayrollWorker: z
        .boolean()
        .meta({ description: "The employees' off payroll worker" })
        .exactOptional(),
      OnStrike: z.boolean().meta({ description: "The employees' on strike" }).exactOptional(),
      P45IssuedDate: z.iso
        .date()
        .meta({ description: "The employees' p45 issued date" })
        .exactOptional(),
      PassportNumber: z
        .string()
        .meta({ description: "The employees' passport number" })
        .exactOptional(),
      PaySchedule: z
        .object({
          '@href': z.string().meta({ description: "The links' href" }).exactOptional(),
          '@rel': z.string().meta({ description: "The links' target type" }).exactOptional(),
          '@title': z.string().meta({ description: "The links' title" }).exactOptional(),
        })
        .meta({ description: "The employees' pay schedule" })
        .exactOptional(),
      PaymentMethod: z
        .enum(['NotSet', 'Cash', 'Cheque', 'BACS', 'FasterPayments', 'Other'])
        .meta({ description: "The employees' payment method" })
        .exactOptional(),
      PaymentToANonIndividual: z
        .boolean()
        .meta({ description: "The employees' payment to a non individual" })
        .exactOptional(),
      Region: z
        .enum(['NotSet', 'England', 'Scotland', 'Wales'])
        .meta({ description: "The employees' region" })
        .exactOptional(),
      Revision: z.int32().meta({ description: "The employees' revision" }).exactOptional(),
      RuleExclusions: z
        .enum([
          'None',
          'NiMissingPayInstructionRule',
          'TaxMissingPayInstructionRule',
          'TaxCodeUpliftRule',
          'NiSetExpectedLetterRule',
          'NiDateOfBirthChangeRetrospectiveCRule',
          'NiDefermentStatusChangeRule',
          'NiEndContractedOutTransferRule',
          'PaymentAfterLeavingTaxCodeRule',
          'LeaverEndInstructionsRule',
          'P45StudentLoanInstructionRule',
          'P45TaxInstructionRule',
          'P45YtdTaxRule',
          'YtdInstructionRule',
          'TaxCodeRegionChangeRule',
          'AutoEnrolmentStatusChangeRule',
          'EmployeeDeceasedRule',
          'BenefitInstructionAutoEndRule',
        ])
        .meta({ description: "The employees' rule exclusions" })
        .exactOptional(),
      Seconded: z
        .enum(['NotSet', 'Stay183DaysOrMore', 'StayLessThan183Days', 'InOutUk'])
        .meta({ description: "The employees' seconded" })
        .exactOptional(),
      StartDate: z.iso.date().meta({ description: "The employees' start date" }).exactOptional(),
      StarterDeclaration: z
        .enum(['PreviouslyReported', 'A', 'B', 'C'])
        .meta({ description: "The employees' starter declaration" })
        .exactOptional(),
      Territory: z
        .literal('UnitedKingdom')
        .meta({ description: "The employees' territory" })
        .exactOptional(),
      Title: z.string().meta({ description: "The employees' title" }).exactOptional(),
      VeteranPeriodStartDate: z.iso
        .date()
        .meta({ description: "The employees' veteran period start date" })
        .exactOptional(),
      WorkingWeek: z
        .enum([
          'None',
          'Monday',
          'Tuesday',
          'Wednesday',
          'Thursday',
          'Friday',
          'AllWeekDays',
          'Saturday',
          'Sunday',
          'AllDays',
        ])
        .meta({ description: "The employees' working week" })
        .exactOptional(),
    })
    .exactOptional(),
})

export type Employee = z.infer<typeof EmployeeSchema>

export const EmployeeSecretSchema = z.object({
  EmployeeSecret: z
    .object({
      Created: z.iso
        .datetime({ offset: true })
        .meta({ description: "The employee secrets' created" })
        .exactOptional(),
      Name: z.string().meta({ description: "The employee secrets' name" }).exactOptional(),
      Value: z.string().meta({ description: "The employee secrets' value" }).exactOptional(),
    })
    .exactOptional(),
})

export type EmployeeSecret = z.infer<typeof EmployeeSecretSchema>

export const EmployeeSummarySchema = z.any()

export type EmployeeSummary = z.infer<typeof EmployeeSummarySchema>

export const EmployerSchema = z.object({
  Employer: z
    .object({
      Address: z
        .object({
          Address1: z.string().meta({ description: "The addresss' line 1" }).exactOptional(),
          Address2: z.string().meta({ description: "The addresss' line 2" }).exactOptional(),
          Address3: z.string().meta({ description: "The addresss' line 3" }).exactOptional(),
          Address4: z.string().meta({ description: "The addresss' line 4" }).exactOptional(),
          Country: z.string().meta({ description: "The addresss' country" }).exactOptional(),
          Postcode: z.string().meta({ description: "The addresss' postcode" }).exactOptional(),
        })
        .meta({ description: "The employers' address" })
        .exactOptional(),
      ApprenticeshipLevyAllowance: z
        .number()
        .meta({ description: "The employers' apprenticeship levy allowance" })
        .exactOptional(),
      AutoEnrolment: z
        .object({
          Pension: z
            .object({
              '@href': z.string().meta({ description: "The links' href" }).exactOptional(),
              '@rel': z.string().meta({ description: "The links' target type" }).exactOptional(),
              '@title': z.string().meta({ description: "The links' title" }).exactOptional(),
            })
            .meta({ description: "The employer auto enrolments' pension" })
            .exactOptional(),
          PostponementDate: z.iso
            .date()
            .meta({ description: "The employer auto enrolments' postponement date" })
            .exactOptional(),
          PrimaryAddress: z
            .object({
              Address1: z.string().meta({ description: "The addresss' line 1" }).exactOptional(),
              Address2: z.string().meta({ description: "The addresss' line 2" }).exactOptional(),
              Address3: z.string().meta({ description: "The addresss' line 3" }).exactOptional(),
              Address4: z.string().meta({ description: "The addresss' line 4" }).exactOptional(),
              Country: z.string().meta({ description: "The addresss' country" }).exactOptional(),
              Postcode: z.string().meta({ description: "The addresss' postcode" }).exactOptional(),
            })
            .meta({ description: "The employer auto enrolments' primary address" })
            .exactOptional(),
          PrimaryEmail: z
            .string()
            .meta({ description: "The employer auto enrolments' primary email" })
            .exactOptional(),
          PrimaryFirstName: z
            .string()
            .meta({ description: "The employer auto enrolments' primary first name" })
            .exactOptional(),
          PrimaryJobTitle: z
            .string()
            .meta({ description: "The employer auto enrolments' primary job title" })
            .exactOptional(),
          PrimaryLastName: z
            .string()
            .meta({ description: "The employer auto enrolments' primary last name" })
            .exactOptional(),
          PrimaryTelephone: z
            .string()
            .meta({ description: "The employer auto enrolments' primary telephone" })
            .exactOptional(),
          ReEnrolmentDayOffset: z
            .int32()
            .meta({ description: "The employer auto enrolments' re enrolment day offset" })
            .exactOptional(),
          ReEnrolmentMonthOffset: z
            .int32()
            .meta({ description: "The employer auto enrolments' re enrolment month offset" })
            .exactOptional(),
          RecentOptOutReEnrolmentExcluded: z
            .boolean()
            .meta({
              description: "The employer auto enrolments' recent opt out re enrolment excluded",
            })
            .exactOptional(),
          SecondaryAddress: z
            .object({
              Address1: z.string().meta({ description: "The addresss' line 1" }).exactOptional(),
              Address2: z.string().meta({ description: "The addresss' line 2" }).exactOptional(),
              Address3: z.string().meta({ description: "The addresss' line 3" }).exactOptional(),
              Address4: z.string().meta({ description: "The addresss' line 4" }).exactOptional(),
              Country: z.string().meta({ description: "The addresss' country" }).exactOptional(),
              Postcode: z.string().meta({ description: "The addresss' postcode" }).exactOptional(),
            })
            .meta({ description: "The employer auto enrolments' secondary address" })
            .exactOptional(),
          SecondaryEmail: z
            .string()
            .meta({ description: "The employer auto enrolments' secondary email" })
            .exactOptional(),
          SecondaryFirstName: z
            .string()
            .meta({ description: "The employer auto enrolments' secondary first name" })
            .exactOptional(),
          SecondaryJobTitle: z
            .string()
            .meta({ description: "The employer auto enrolments' secondary job title" })
            .exactOptional(),
          SecondaryLastName: z
            .string()
            .meta({ description: "The employer auto enrolments' secondary last name" })
            .exactOptional(),
          SecondaryTelephone: z
            .string()
            .meta({ description: "The employer auto enrolments' secondary telephone" })
            .exactOptional(),
          StagingDate: z.iso
            .date()
            .meta({ description: "The employer auto enrolments' staging date" })
            .exactOptional(),
        })
        .meta({ description: "The employers' auto enrolment" })
        .exactOptional(),
      BacsServiceUserNumber: z
        .string()
        .meta({ description: "The employers' bacs service user number" })
        .exactOptional(),
      BankAccount: z
        .object({
          AccountName: z
            .string()
            .meta({ description: "The bank accounts' account name" })
            .exactOptional(),
          AccountNumber: z
            .string()
            .meta({ description: "The bank accounts' account number" })
            .exactOptional(),
          BranchName: z
            .string()
            .meta({ description: "The bank accounts' branch name" })
            .exactOptional(),
          Reference: z
            .string()
            .meta({ description: "The bank accounts' reference" })
            .exactOptional(),
          SortCode: z
            .string()
            .meta({ description: "The bank accounts' sort code" })
            .exactOptional(),
        })
        .meta({ description: "The employers' bank account" })
        .exactOptional(),
      CalculateApprenticeshipLevy: z
        .boolean()
        .meta({ description: "The employers' calculate apprenticeship levy" })
        .exactOptional(),
      ClaimEmploymentAllowance: z
        .boolean()
        .meta({ description: "The employers' claim employment allowance" })
        .exactOptional(),
      ClaimSmallEmployerRelief: z
        .boolean()
        .meta({ description: "The employers' claim small employer relief" })
        .exactOptional(),
      EffectiveDate: z.iso
        .date()
        .meta({ description: "The employers' effective date" })
        .exactOptional(),
      HmrcSettings: z
        .object({
          AccountingOfficeRef: z
            .string()
            .meta({ description: "The hmrc settingss' accounting office ref" })
            .exactOptional(),
          COTAXRef: z
            .string()
            .meta({ description: "The hmrc settingss' c o t a x ref" })
            .exactOptional(),
          ContactEmail: z
            .string()
            .meta({ description: "The hmrc settingss' contact email" })
            .exactOptional(),
          ContactFax: z
            .string()
            .meta({ description: "The hmrc settingss' contact fax" })
            .exactOptional(),
          ContactFirstName: z
            .string()
            .meta({ description: "The hmrc settingss' contact first name" })
            .exactOptional(),
          ContactLastName: z
            .string()
            .meta({ description: "The hmrc settingss' contact last name" })
            .exactOptional(),
          ContactTelephone: z
            .string()
            .meta({ description: "The hmrc settingss' contact telephone" })
            .exactOptional(),
          EmploymentAllowanceOverride: z
            .number()
            .meta({ description: "The hmrc settingss' employment allowance override" })
            .exactOptional(),
          Password: z
            .string()
            .meta({ description: "The hmrc settingss' password" })
            .exactOptional(),
          SAUTR: z.string().meta({ description: "The hmrc settingss' s a u t r" }).exactOptional(),
          Sender: z
            .enum([
              'Employer',
              'Individual',
              'Company',
              'Agent',
              'Bureau',
              'Partnership',
              'Trust',
              'Government',
              'ActingInCapacity',
              'Other',
            ])
            .meta({ description: "The hmrc settingss' sender" })
            .exactOptional(),
          SenderId: z
            .string()
            .meta({ description: "The hmrc settingss' sender id" })
            .exactOptional(),
          StateAidSector: z
            .enum([
              'Agriculture',
              'FisheriesAquaculture',
              'RoadTransport',
              'Industrial',
              'NotApplicable',
            ])
            .meta({ description: "The hmrc settingss' state aid sector" })
            .exactOptional(),
          TaxOfficeNumber: z
            .string()
            .meta({ description: "The hmrc settingss' tax office number" })
            .exactOptional(),
          TaxOfficeReference: z
            .string()
            .meta({ description: "The hmrc settingss' tax office reference" })
            .exactOptional(),
        })
        .meta({ description: "The employers' hmrc settings" })
        .exactOptional(),
      MetaData: z.object({}).meta({ description: "The employers' meta data" }).exactOptional(),
      Name: z.string().meta({ description: "The employers' name" }).exactOptional(),
      NextRevisionDate: z.iso
        .date()
        .meta({ description: "The employers' next revision date" })
        .exactOptional(),
      Region: z
        .enum(['NotSet', 'England', 'Scotland', 'Wales'])
        .meta({ description: "The employers' region" })
        .exactOptional(),
      Revision: z.int32().meta({ description: "The employers' revision" }).exactOptional(),
      RuleExclusions: z
        .enum([
          'None',
          'NiMissingPayInstructionRule',
          'TaxMissingPayInstructionRule',
          'TaxCodeUpliftRule',
          'NiSetExpectedLetterRule',
          'NiDateOfBirthChangeRetrospectiveCRule',
          'NiDefermentStatusChangeRule',
          'NiEndContractedOutTransferRule',
          'PaymentAfterLeavingTaxCodeRule',
          'LeaverEndInstructionsRule',
          'P45StudentLoanInstructionRule',
          'P45TaxInstructionRule',
          'P45YtdTaxRule',
          'YtdInstructionRule',
          'TaxCodeRegionChangeRule',
          'AutoEnrolmentStatusChangeRule',
          'EmployeeDeceasedRule',
          'BenefitInstructionAutoEndRule',
        ])
        .meta({ description: "The employers' rule exclusions" })
        .exactOptional(),
      Territory: z
        .literal('UnitedKingdom')
        .meta({ description: "The employers' territory" })
        .exactOptional(),
    })
    .exactOptional(),
})

export type Employer = z.infer<typeof EmployerSchema>

export const EmployerSecretSchema = z.object({
  EmployerSecret: z
    .object({
      Created: z.iso
        .datetime({ offset: true })
        .meta({ description: "The employer secrets' created" })
        .exactOptional(),
      Name: z.string().meta({ description: "The employer secrets' name" }).exactOptional(),
      Value: z.string().meta({ description: "The employer secrets' value" }).exactOptional(),
    })
    .exactOptional(),
})

export type EmployerSecret = z.infer<typeof EmployerSecretSchema>

export const EmployerSummarySchema = z.any()

export type EmployerSummary = z.infer<typeof EmployerSummarySchema>

export const ErrorModelSchema = z.object({
  ErrorModel: z
    .object({
      Description: z
        .string()
        .meta({ description: "The error models' description" })
        .exactOptional(),
      ErrorCategory: z
        .enum(['General', 'NotFound', 'NotAuthorised', 'ValidationFailure'])
        .meta({ description: "The error models' error category" })
        .exactOptional(),
      Errors: z
        .object({ Error: z.array(z.string()).exactOptional() })
        .meta({ description: "The error models' errors" })
        .exactOptional(),
    })
    .exactOptional(),
})

export type ErrorModel = z.infer<typeof ErrorModelSchema>

export const HealthCheckSchema = z.object({
  HealthCheck: z
    .object({
      Info: z.string().meta({ description: "The health checks' info" }).exactOptional(),
      Version: z.string().meta({ description: "The health checks' version" }).exactOptional(),
    })
    .exactOptional(),
})

export type HealthCheck = z.infer<typeof HealthCheckSchema>

export const HolidaySchemeSchema = z.object({
  HolidayScheme: z
    .object({
      AccrualPayCodes: z
        .object({ PayCode: z.array(z.string()).exactOptional() })
        .meta({ description: "The holiday schemes' accrual pay codes" })
        .exactOptional(),
      AllowExceedAnnualEntitlement: z
        .boolean()
        .meta({ description: "The holiday schemes' allow exceed annual entitlement" })
        .exactOptional(),
      AllowNegativeBalance: z
        .boolean()
        .meta({ description: "The holiday schemes' allow negative balance" })
        .exactOptional(),
      AnnualEntitlementWeeks: z
        .number()
        .meta({ description: "The holiday schemes' annual entitlement weeks" })
        .exactOptional(),
      BankHolidayInclusive: z
        .boolean()
        .meta({ description: "The holiday schemes' bank holiday inclusive" })
        .exactOptional(),
      Code: z.string().meta({ description: "The holiday schemes' code" }).exactOptional(),
      EffectiveDate: z.iso
        .date()
        .meta({ description: "The holiday schemes' effective date" })
        .exactOptional(),
      MaxCarryOverDays: z
        .number()
        .meta({ description: "The holiday schemes' max carry over days" })
        .exactOptional(),
      NextRevisionDate: z.iso
        .date()
        .meta({ description: "The holiday schemes' next revision date" })
        .exactOptional(),
      OffsetPayment: z
        .boolean()
        .meta({ description: "The holiday schemes' offset payment" })
        .exactOptional(),
      Revision: z.int32().meta({ description: "The holiday schemes' revision" }).exactOptional(),
      SchemeCeasedDate: z.iso
        .date()
        .meta({ description: "The holiday schemes' scheme ceased date" })
        .exactOptional(),
      SchemeKey: z
        .string()
        .meta({ description: "The holiday schemes' scheme key" })
        .exactOptional(),
      SchemeName: z
        .string()
        .meta({ description: "The holiday schemes' scheme name" })
        .exactOptional(),
      YearStartDay: z
        .int32()
        .meta({ description: "The holiday schemes' year start day" })
        .exactOptional(),
      YearStartMonth: z
        .int32()
        .meta({ description: "The holiday schemes' year start month" })
        .exactOptional(),
    })
    .exactOptional(),
})

export type HolidayScheme = z.infer<typeof HolidaySchemeSchema>

export const JobInfoSchema = z.object({
  JobInfo: z
    .object({
      Created: z.iso
        .datetime({ offset: true })
        .meta({ description: "The job infos' created" })
        .exactOptional(),
      EmployerKey: z.string().meta({ description: "The job infos' employer key" }).exactOptional(),
      Errors: z
        .object({ Error: z.array(z.string()).exactOptional() })
        .meta({ description: "The job infos' errors" })
        .exactOptional(),
      HoldingDate: z.iso
        .datetime({ offset: true })
        .meta({ description: "The job infos' holding date" })
        .exactOptional(),
      JobId: z.string().meta({ description: "The job infos' job id" }).exactOptional(),
      JobStatus: z
        .enum(['New', 'Pending', 'InProgress', 'Success', 'Failed', 'OnHold'])
        .meta({ description: "The job infos' job status" })
        .exactOptional(),
      JobType: z.string().meta({ description: "The job infos' job type" }).exactOptional(),
      LastUpdated: z.iso
        .datetime({ offset: true })
        .meta({ description: "The job infos' last updated" })
        .exactOptional(),
      Progress: z.number().meta({ description: "The job infos' progress" }).exactOptional(),
    })
    .exactOptional(),
})

export type JobInfo = z.infer<typeof JobInfoSchema>

export const JournalExpressionDataTableSchema = z.any()

export type JournalExpressionDataTable = z.infer<typeof JournalExpressionDataTableSchema>

export const JournalInstructionSchema = z.object({
  JournalInstruction: z
    .object({
      AccountingType: z
        .enum(['Credit', 'Debit'])
        .meta({ description: "The journal instructions' accounting type" })
        .exactOptional(),
      Description: z
        .string()
        .meta({ description: "The journal instructions' description" })
        .exactOptional(),
      EndDate: z.iso
        .date()
        .meta({ description: "The journal instructions' end date" })
        .exactOptional(),
      Expression: z
        .string()
        .meta({ description: "The journal instructions' expression" })
        .exactOptional(),
      JournalLineTag: z
        .string()
        .meta({ description: "The journal instructions' journal line tag" })
        .exactOptional(),
      LedgerTarget: z
        .string()
        .meta({ description: "The journal instructions' ledger target" })
        .exactOptional(),
      NomCode: z
        .string()
        .meta({ description: "The journal instructions' nom code" })
        .exactOptional(),
      StartDate: z.iso
        .date()
        .meta({ description: "The journal instructions' start date" })
        .exactOptional(),
      SubNomCode: z
        .string()
        .meta({ description: "The journal instructions' sub nom code" })
        .exactOptional(),
    })
    .exactOptional(),
})

export type JournalInstruction = z.infer<typeof JournalInstructionSchema>

export const JournalLineSchema = z.object({
  JournalLine: z
    .object({
      Credit: z.number().meta({ description: "The journal lines' credit" }).exactOptional(),
      Debit: z.number().meta({ description: "The journal lines' debit" }).exactOptional(),
      Description: z
        .string()
        .meta({ description: "The journal lines' description" })
        .exactOptional(),
      Employee: z
        .object({
          '@href': z.string().meta({ description: "The links' href" }).exactOptional(),
          '@rel': z.string().meta({ description: "The links' target type" }).exactOptional(),
          '@title': z.string().meta({ description: "The links' title" }).exactOptional(),
        })
        .meta({ description: "The journal lines' employee" })
        .exactOptional(),
      Generated: z.iso
        .datetime({ offset: true })
        .meta({ description: "The journal lines' generated" })
        .exactOptional(),
      Grouping: z.string().meta({ description: "The journal lines' grouping" }).exactOptional(),
      LedgerTarget: z
        .string()
        .meta({ description: "The journal lines' ledger target" })
        .exactOptional(),
      NomCode: z.string().meta({ description: "The journal lines' nom code" }).exactOptional(),
      PayFrequency: z
        .enum(['Weekly', 'Monthly', 'TwoWeekly', 'FourWeekly', 'Yearly'])
        .meta({ description: "The journal lines' pay frequency" })
        .exactOptional(),
      PayRun: z
        .object({
          '@href': z.string().meta({ description: "The links' href" }).exactOptional(),
          '@rel': z.string().meta({ description: "The links' target type" }).exactOptional(),
          '@title': z.string().meta({ description: "The links' title" }).exactOptional(),
        })
        .meta({ description: "The journal lines' pay run" })
        .exactOptional(),
      SubContractor: z
        .object({
          '@href': z.string().meta({ description: "The links' href" }).exactOptional(),
          '@rel': z.string().meta({ description: "The links' target type" }).exactOptional(),
          '@title': z.string().meta({ description: "The links' title" }).exactOptional(),
        })
        .meta({ description: "The journal lines' sub contractor" })
        .exactOptional(),
      SubNomCode: z
        .string()
        .meta({ description: "The journal lines' sub nom code" })
        .exactOptional(),
      TaxPeriod: z.int32().meta({ description: "The journal lines' tax period" }).exactOptional(),
      TaxYear: z.int32().meta({ description: "The journal lines' tax year" }).exactOptional(),
    })
    .exactOptional(),
})

export type JournalLine = z.infer<typeof JournalLineSchema>

export const LinkSchema = z.object({
  Link: z
    .object({
      '@href': z.string().meta({ description: "The links' href" }).exactOptional(),
      '@rel': z.string().meta({ description: "The links' target type" }).exactOptional(),
      '@title': z.string().meta({ description: "The links' title" }).exactOptional(),
    })
    .exactOptional(),
})

export type Link = z.infer<typeof LinkSchema>

export const LinkCollectionSchema = z.object({
  LinkCollection: z
    .object({
      Links: z
        .object({
          Link: z
            .array(
              z.object({
                '@href': z.string().meta({ description: "The links' href" }).exactOptional(),
                '@rel': z.string().meta({ description: "The links' target type" }).exactOptional(),
                '@title': z.string().meta({ description: "The links' title" }).exactOptional(),
              }),
            )
            .exactOptional(),
        })
        .meta({ description: "The link collections' links" })
        .exactOptional(),
    })
    .exactOptional(),
})

export type LinkCollection = z.infer<typeof LinkCollectionSchema>

export const NominalCodeSchema = z.object({
  NominalCode: z
    .object({
      Description: z
        .string()
        .meta({ description: "The nominal codes' description" })
        .exactOptional(),
      Key: z.string().meta({ description: "The nominal codes' key" }).exactOptional(),
    })
    .exactOptional(),
})

export type NominalCode = z.infer<typeof NominalCodeSchema>

export const PayCodeSchema = z.object({
  PayCode: z
    .object({
      Benefit: z.boolean().meta({ description: "The pay codes' benefit" }).exactOptional(),
      Code: z.string().meta({ description: "The pay codes' code" }).exactOptional(),
      Description: z.string().meta({ description: "The pay codes' description" }).exactOptional(),
      EffectiveDate: z.iso
        .date()
        .meta({ description: "The pay codes' effective date" })
        .exactOptional(),
      MetaData: z.object({}).meta({ description: "The pay codes' meta data" }).exactOptional(),
      NextRevisionDate: z.iso
        .date()
        .meta({ description: "The pay codes' next revision date" })
        .exactOptional(),
      Niable: z.boolean().meta({ description: "The pay codes' niable" }).exactOptional(),
      NominalCode: z
        .object({
          '@href': z.string().meta({ description: "The links' href" }).exactOptional(),
          '@rel': z.string().meta({ description: "The links' target type" }).exactOptional(),
          '@title': z.string().meta({ description: "The links' title" }).exactOptional(),
        })
        .meta({ description: "The pay codes' nominal code" })
        .exactOptional(),
      NonArrestable: z
        .boolean()
        .meta({ description: "The pay codes' non arrestable" })
        .exactOptional(),
      Notional: z.boolean().meta({ description: "The pay codes' notional" }).exactOptional(),
      Readonly: z.boolean().meta({ description: "The pay codes' readonly" }).exactOptional(),
      Region: z
        .enum(['NotSet', 'England', 'Scotland', 'Wales'])
        .meta({ description: "The pay codes' region" })
        .exactOptional(),
      Revision: z.int32().meta({ description: "The pay codes' revision" }).exactOptional(),
      Taxable: z.boolean().meta({ description: "The pay codes' taxable" }).exactOptional(),
      Territory: z
        .literal('UnitedKingdom')
        .meta({ description: "The pay codes' territory" })
        .exactOptional(),
      Type: z
        .enum(['NotSet', 'Payment', 'Deduction'])
        .meta({ description: "The pay codes' type" })
        .exactOptional(),
    })
    .exactOptional(),
})

export type PayCode = z.infer<typeof PayCodeSchema>

export const PayInstructionSchema = z.object({
  PayInstruction: z
    .object({
      Description: z
        .string()
        .meta({ description: "The pay instructions' description" })
        .exactOptional(),
      EndDate: z.iso.date().meta({ description: "The pay instructions' end date" }).exactOptional(),
      PayLineTag: z
        .string()
        .meta({ description: "The pay instructions' pay line tag" })
        .exactOptional(),
      StartDate: z.iso
        .date()
        .meta({ description: "The pay instructions' start date" })
        .exactOptional(),
    })
    .exactOptional(),
})

export type PayInstruction = z.infer<typeof PayInstructionSchema>

export const PayLineSchema = z.object({
  PayLine: z
    .object({
      Calculator: z.string().meta({ description: "The pay lines' calculator" }).exactOptional(),
      Description: z.string().meta({ description: "The pay lines' description" }).exactOptional(),
      Generated: z.iso
        .datetime({ offset: true })
        .meta({ description: "The pay lines' generated" })
        .exactOptional(),
      PayCode: z.string().meta({ description: "The pay lines' pay code" }).exactOptional(),
      PayCodeType: z
        .enum(['NotSet', 'Payment', 'Deduction'])
        .meta({ description: "The pay lines' pay code type" })
        .exactOptional(),
      PayRunSequence: z
        .int32()
        .meta({ description: "The pay lines' pay run sequence" })
        .exactOptional(),
      PaymentDate: z.iso
        .date()
        .meta({ description: "The pay lines' payment date" })
        .exactOptional(),
      TaxPeriod: z.int32().meta({ description: "The pay lines' tax period" }).exactOptional(),
      TaxYear: z.int32().meta({ description: "The pay lines' tax year" }).exactOptional(),
      Value: z.number().meta({ description: "The pay lines' value" }).exactOptional(),
    })
    .exactOptional(),
})

export type PayLine = z.infer<typeof PayLineSchema>

export const PayRunSchema = z.object({
  PayRun: z
    .object({
      Executed: z.iso
        .datetime({ offset: true })
        .meta({ description: "The pay runs' executed" })
        .exactOptional(),
      IsSupplementary: z
        .boolean()
        .meta({ description: "The pay runs' is supplementary" })
        .exactOptional(),
      PayFrequency: z
        .enum(['Weekly', 'Monthly', 'TwoWeekly', 'FourWeekly', 'Yearly'])
        .meta({ description: "The pay runs' pay frequency" })
        .exactOptional(),
      PaySchedule: z
        .object({
          '@href': z.string().meta({ description: "The links' href" }).exactOptional(),
          '@rel': z.string().meta({ description: "The links' target type" }).exactOptional(),
          '@title': z.string().meta({ description: "The links' title" }).exactOptional(),
        })
        .meta({ description: "The pay runs' pay schedule" })
        .exactOptional(),
      PaymentDate: z.iso.date().meta({ description: "The pay runs' payment date" }).exactOptional(),
      PeriodEnd: z.iso.date().meta({ description: "The pay runs' period end" }).exactOptional(),
      PeriodStart: z.iso.date().meta({ description: "The pay runs' period start" }).exactOptional(),
      ProceedingPayRun: z
        .object({
          '@href': z.string().meta({ description: "The links' href" }).exactOptional(),
          '@rel': z.string().meta({ description: "The links' target type" }).exactOptional(),
          '@title': z.string().meta({ description: "The links' title" }).exactOptional(),
        })
        .meta({ description: "The pay runs' proceeding pay run" })
        .exactOptional(),
      Sequence: z.int32().meta({ description: "The pay runs' sequence" }).exactOptional(),
      TaxPeriod: z.int32().meta({ description: "The pay runs' tax period" }).exactOptional(),
      TaxYear: z.int32().meta({ description: "The pay runs' tax year" }).exactOptional(),
    })
    .exactOptional(),
})

export type PayRun = z.infer<typeof PayRunSchema>

export const PayRunJobInstructionSchema = z.object({
  PayRunJobInstruction: z
    .object({
      Employees: z
        .object({
          Employee: z
            .array(
              z.object({
                '@href': z.string().meta({ description: "The links' href" }).exactOptional(),
                '@rel': z.string().meta({ description: "The links' target type" }).exactOptional(),
                '@title': z.string().meta({ description: "The links' title" }).exactOptional(),
              }),
            )
            .exactOptional(),
        })
        .meta({ description: "The pay run job instructions' employees" })
        .exactOptional(),
      EndDate: z.iso
        .date()
        .meta({ description: "The pay run job instructions' end date" })
        .exactOptional(),
      HoldingDate: z.iso
        .datetime({ offset: true })
        .meta({ description: "The pay run job instructions' holding date" })
        .exactOptional(),
      IsSupplementary: z
        .boolean()
        .meta({ description: "The pay run job instructions' is supplementary" })
        .exactOptional(),
      PaySchedule: z
        .object({
          '@href': z.string().meta({ description: "The links' href" }).exactOptional(),
          '@rel': z.string().meta({ description: "The links' target type" }).exactOptional(),
          '@title': z.string().meta({ description: "The links' title" }).exactOptional(),
        })
        .meta({ description: "The pay run job instructions' pay schedule" })
        .exactOptional(),
      PaymentDate: z.iso
        .date()
        .meta({ description: "The pay run job instructions' payment date" })
        .exactOptional(),
      StartDate: z.iso
        .date()
        .meta({ description: "The pay run job instructions' start date" })
        .exactOptional(),
    })
    .exactOptional(),
})

export type PayRunJobInstruction = z.infer<typeof PayRunJobInstructionSchema>

export const PayScheduleSchema = z.object({
  PaySchedule: z
    .object({
      MetaData: z.object({}).meta({ description: "The pay schedules' meta data" }).exactOptional(),
      Name: z.string().meta({ description: "The pay schedules' name" }).exactOptional(),
      PayFrequency: z
        .enum(['Weekly', 'Monthly', 'TwoWeekly', 'FourWeekly', 'Yearly'])
        .meta({ description: "The pay schedules' pay frequency" })
        .exactOptional(),
    })
    .exactOptional(),
})

export type PaySchedule = z.infer<typeof PayScheduleSchema>

export const PensionSchema = z.object({
  Pension: z
    .object({
      AECompatible: z
        .boolean()
        .meta({ description: "The pensions' a e compatible" })
        .exactOptional(),
      Certification: z
        .enum(['NotSet', 'Set1', 'Set2', 'Set3'])
        .meta({ description: "The pensions' certification" })
        .exactOptional(),
      Code: z.string().meta({ description: "The pensions' code" }).exactOptional(),
      ContributionDeductionDay: z
        .int32()
        .meta({ description: "The pensions' contribution deduction day" })
        .exactOptional(),
      EffectiveDate: z.iso
        .date()
        .meta({ description: "The pensions' effective date" })
        .exactOptional(),
      EmployeeContributionCash: z
        .number()
        .meta({ description: "The pensions' employee contribution cash" })
        .exactOptional(),
      EmployeeContributionPercent: z
        .number()
        .meta({ description: "The pensions' employee contribution percent" })
        .exactOptional(),
      EmployerContributionCash: z
        .number()
        .meta({ description: "The pensions' employer contribution cash" })
        .exactOptional(),
      EmployerContributionPercent: z
        .number()
        .meta({ description: "The pensions' employer contribution percent" })
        .exactOptional(),
      EmployerNiSaving: z
        .boolean()
        .meta({ description: "The pensions' employer ni saving" })
        .exactOptional(),
      EmployerNiSavingPercentage: z
        .number()
        .meta({ description: "The pensions' employer ni saving percentage" })
        .exactOptional(),
      Group: z.string().meta({ description: "The pensions' group" }).exactOptional(),
      LowerThreshold: z
        .number()
        .meta({ description: "The pensions' lower threshold" })
        .exactOptional(),
      MetaData: z.object({}).meta({ description: "The pensions' meta data" }).exactOptional(),
      NextRevisionDate: z.iso
        .date()
        .meta({ description: "The pensions' next revision date" })
        .exactOptional(),
      PensionablePayCodes: z
        .object({ PayCode: z.array(z.string()).exactOptional() })
        .meta({ description: "The pensions' pensionable pay codes" })
        .exactOptional(),
      ProRataMethod: z
        .enum([
          'NotSet',
          'Annual260Days',
          'Annual365Days',
          'AnnualQualifyingDays',
          'DaysPerCalendarMonth',
          'DaysPerTaxPeriod',
          'WorkingDaysPerCalendarMonth',
          'WeekDaysPerCalendarMonth',
        ])
        .meta({ description: "The pensions' pro rata method" })
        .exactOptional(),
      ProviderEmployerRef: z
        .string()
        .meta({ description: "The pensions' provider employer ref" })
        .exactOptional(),
      ProviderName: z.string().meta({ description: "The pensions' provider name" }).exactOptional(),
      QualifyingPayCodes: z
        .object({ PayCode: z.array(z.string()).exactOptional() })
        .meta({ description: "The pensions' qualifying pay codes" })
        .exactOptional(),
      RasRoundingOverride: z
        .enum([
          'NotSet',
          'PennyUp',
          'PennyDown',
          'Bankers',
          'FiveUp',
          'FiveDown',
          'Floor',
          'Ceiling',
        ])
        .meta({ description: "The pensions' ras rounding override" })
        .exactOptional(),
      Revision: z.int32().meta({ description: "The pensions' revision" }).exactOptional(),
      RoundingOption: z
        .enum([
          'NotSet',
          'PennyUp',
          'PennyDown',
          'Bankers',
          'FiveUp',
          'FiveDown',
          'Floor',
          'Ceiling',
        ])
        .meta({ description: "The pensions' rounding option" })
        .exactOptional(),
      SalarySacrifice: z
        .boolean()
        .meta({ description: "The pensions' salary sacrifice" })
        .exactOptional(),
      SchemeName: z.string().meta({ description: "The pensions' scheme name" }).exactOptional(),
      SubGroup: z.string().meta({ description: "The pensions' sub group" }).exactOptional(),
      TaxationMethod: z
        .enum(['NotSet', 'NetBased', 'ReliefAtSource', 'TaxReliefExcluded'])
        .meta({ description: "The pensions' taxation method" })
        .exactOptional(),
      UpperThreshold: z
        .number()
        .meta({ description: "The pensions' upper threshold" })
        .exactOptional(),
      UseAEThresholds: z
        .boolean()
        .meta({ description: "The pensions' use a e thresholds" })
        .exactOptional(),
    })
    .exactOptional(),
})

export type Pension = z.infer<typeof PensionSchema>

export const PermissionSchema = z.object({
  Permission: z
    .object({
      Description: z.string().meta({ description: "The permissions' description" }).exactOptional(),
      Expression: z.string().meta({ description: "The permissions' expression" }).exactOptional(),
      Name: z.string().meta({ description: "The permissions' name" }).exactOptional(),
      Policy: z
        .enum(['Allow', 'Deny'])
        .meta({ description: "The permissions' policy" })
        .exactOptional(),
      Verbs: z
        .enum(['Read', 'Write', 'Delete', 'All'])
        .meta({ description: "The permissions' verbs" })
        .exactOptional(),
    })
    .exactOptional(),
})

export type Permission = z.infer<typeof PermissionSchema>

export const QuerySchema = z.object({
  Query: z
    .object({
      Encoding: z.string().meta({ description: "The querys' encoding" }).exactOptional(),
      ExcludeNullOrEmptyElements: z
        .boolean()
        .meta({ description: "The querys' exclude null or empty elements" })
        .exactOptional(),
      Groups: z
        .object({
          Group: z
            .array(
              z.object({
                '@GroupName': z
                  .string()
                  .meta({ description: "The entity groups' group name" })
                  .exactOptional(),
                '@ItemName': z
                  .string()
                  .meta({ description: "The entity groups' item name" })
                  .exactOptional(),
                '@LoopExpression': z
                  .string()
                  .meta({ description: "The entity groups' loop expression" })
                  .exactOptional(),
                '@Predicate': z
                  .string()
                  .meta({ description: "The entity groups' predicate" })
                  .exactOptional(),
                '@Selector': z
                  .string()
                  .meta({ description: "The entity groups' selector" })
                  .exactOptional(),
                '@UniqueKeyVariable': z
                  .string()
                  .meta({ description: "The entity groups' unique key variable" })
                  .exactOptional(),
                Condition: z
                  .array(
                    z.object({
                      '@ValueA': z
                        .string()
                        .meta({ description: "The compare condition bases' value a" })
                        .exactOptional(),
                      '@ValueB': z
                        .string()
                        .meta({ description: "The compare condition bases' value b" })
                        .exactOptional(),
                    }),
                  )
                  .meta({ description: "The entity groups' conditions" })
                  .exactOptional(),
                Filter: z
                  .array(
                    z.object({
                      '@IsOr': z
                        .boolean()
                        .meta({ description: "The filter bases' is or" })
                        .exactOptional(),
                      '@Property': z
                        .string()
                        .meta({ description: "The filter bases' property" })
                        .exactOptional(),
                      '@Value': z
                        .string()
                        .meta({ description: "The filter bases' value" })
                        .exactOptional(),
                    }),
                  )
                  .meta({ description: "The entity groups' filters" })
                  .exactOptional(),
                Order: z
                  .array(
                    z.object({
                      '@Property': z
                        .string()
                        .meta({ description: "The order by bases' property" })
                        .exactOptional(),
                    }),
                  )
                  .meta({ description: "The entity groups' ordering" })
                  .exactOptional(),
                Output: z
                  .array(
                    z.object({
                      '@MaxLength': z
                        .string()
                        .meta({ description: "The output bases' max length" })
                        .exactOptional(),
                      '@Output': z
                        .enum([
                          'Element',
                          'Attribute',
                          'Variable',
                          'VariableSum',
                          'VariableAppend',
                          'VariablePrepend',
                          'ElementDatePart',
                          'InnerText',
                        ])
                        .meta({ description: "The output bases' output" })
                        .exactOptional(),
                    }),
                  )
                  .meta({ description: "The entity groups' outputs" })
                  .exactOptional(),
              }),
            )
            .exactOptional(),
        })
        .meta({ description: "The querys' groups" })
        .exactOptional(),
      RootNodeName: z.string().meta({ description: "The querys' root node name" }).exactOptional(),
      SuppressMetricAttributes: z
        .boolean()
        .meta({ description: "The querys' suppress metric attributes" })
        .exactOptional(),
      Variables: z
        .object({
          Variable: z
            .array(
              z.object({
                '@Name': z
                  .string()
                  .meta({ description: "The name value pairs' name" })
                  .exactOptional(),
                '@Value': z
                  .string()
                  .meta({ description: "The name value pairs' value" })
                  .exactOptional(),
              }),
            )
            .exactOptional(),
        })
        .meta({ description: "The querys' variables" })
        .exactOptional(),
    })
    .exactOptional(),
})

export type Query = z.infer<typeof QuerySchema>

export const ReportDefinitionSchema = z.object({
  ReportDefinition: z
    .object({
      Active: z.boolean().meta({ description: "The report definitions' active" }).exactOptional(),
      Readonly: z
        .boolean()
        .meta({ description: "The report definitions' readonly" })
        .exactOptional(),
      ReportQuery: z
        .object({
          Encoding: z.string().meta({ description: "The querys' encoding" }).exactOptional(),
          ExcludeNullOrEmptyElements: z
            .boolean()
            .meta({ description: "The querys' exclude null or empty elements" })
            .exactOptional(),
          Groups: z
            .object({
              Group: z
                .array(
                  z.object({
                    '@GroupName': z
                      .string()
                      .meta({ description: "The entity groups' group name" })
                      .exactOptional(),
                    '@ItemName': z
                      .string()
                      .meta({ description: "The entity groups' item name" })
                      .exactOptional(),
                    '@LoopExpression': z
                      .string()
                      .meta({ description: "The entity groups' loop expression" })
                      .exactOptional(),
                    '@Predicate': z
                      .string()
                      .meta({ description: "The entity groups' predicate" })
                      .exactOptional(),
                    '@Selector': z
                      .string()
                      .meta({ description: "The entity groups' selector" })
                      .exactOptional(),
                    '@UniqueKeyVariable': z
                      .string()
                      .meta({ description: "The entity groups' unique key variable" })
                      .exactOptional(),
                    Condition: z
                      .array(
                        z.object({
                          '@ValueA': z
                            .string()
                            .meta({ description: "The compare condition bases' value a" })
                            .exactOptional(),
                          '@ValueB': z
                            .string()
                            .meta({ description: "The compare condition bases' value b" })
                            .exactOptional(),
                        }),
                      )
                      .meta({ description: "The entity groups' conditions" })
                      .exactOptional(),
                    Filter: z
                      .array(
                        z.object({
                          '@IsOr': z
                            .boolean()
                            .meta({ description: "The filter bases' is or" })
                            .exactOptional(),
                          '@Property': z
                            .string()
                            .meta({ description: "The filter bases' property" })
                            .exactOptional(),
                          '@Value': z
                            .string()
                            .meta({ description: "The filter bases' value" })
                            .exactOptional(),
                        }),
                      )
                      .meta({ description: "The entity groups' filters" })
                      .exactOptional(),
                    Order: z
                      .array(
                        z.object({
                          '@Property': z
                            .string()
                            .meta({ description: "The order by bases' property" })
                            .exactOptional(),
                        }),
                      )
                      .meta({ description: "The entity groups' ordering" })
                      .exactOptional(),
                    Output: z
                      .array(
                        z.object({
                          '@MaxLength': z
                            .string()
                            .meta({ description: "The output bases' max length" })
                            .exactOptional(),
                          '@Output': z
                            .enum([
                              'Element',
                              'Attribute',
                              'Variable',
                              'VariableSum',
                              'VariableAppend',
                              'VariablePrepend',
                              'ElementDatePart',
                              'InnerText',
                            ])
                            .meta({ description: "The output bases' output" })
                            .exactOptional(),
                        }),
                      )
                      .meta({ description: "The entity groups' outputs" })
                      .exactOptional(),
                  }),
                )
                .exactOptional(),
            })
            .meta({ description: "The querys' groups" })
            .exactOptional(),
          RootNodeName: z
            .string()
            .meta({ description: "The querys' root node name" })
            .exactOptional(),
          SuppressMetricAttributes: z
            .boolean()
            .meta({ description: "The querys' suppress metric attributes" })
            .exactOptional(),
          Variables: z
            .object({
              Variable: z
                .array(
                  z.object({
                    '@Name': z
                      .string()
                      .meta({ description: "The name value pairs' name" })
                      .exactOptional(),
                    '@Value': z
                      .string()
                      .meta({ description: "The name value pairs' value" })
                      .exactOptional(),
                  }),
                )
                .exactOptional(),
            })
            .meta({ description: "The querys' variables" })
            .exactOptional(),
        })
        .meta({ description: "The report definitions' report query" })
        .exactOptional(),
      SupportedTransforms: z
        .string()
        .meta({ description: "The report definitions' supported transforms" })
        .exactOptional(),
      Title: z.string().meta({ description: "The report definitions' title" }).exactOptional(),
      Version: z.string().meta({ description: "The report definitions' version" }).exactOptional(),
    })
    .exactOptional(),
})

export type ReportDefinition = z.infer<typeof ReportDefinitionSchema>

export const ReportLineSchema = z.object({
  ReportLine: z
    .object({
      Description: z
        .string()
        .meta({ description: "The report lines' description" })
        .exactOptional(),
      Generated: z.iso
        .datetime({ offset: true })
        .meta({ description: "The report lines' generated" })
        .exactOptional(),
      TaxMonth: z.int32().meta({ description: "The report lines' tax month" }).exactOptional(),
      TaxYear: z.int32().meta({ description: "The report lines' tax year" }).exactOptional(),
      Value: z.number().meta({ description: "The report lines' value" }).exactOptional(),
    })
    .exactOptional(),
})

export type ReportLine = z.infer<typeof ReportLineSchema>

export const ReportingInstructionSchema = z.object({
  ReportingInstruction: z
    .object({
      EndDate: z.iso
        .date()
        .meta({ description: "The reporting instructions' end date" })
        .exactOptional(),
      StartDate: z.iso
        .date()
        .meta({ description: "The reporting instructions' start date" })
        .exactOptional(),
      TaxMonth: z
        .int32()
        .meta({ description: "The reporting instructions' tax month" })
        .exactOptional(),
      TaxYear: z
        .int32()
        .meta({ description: "The reporting instructions' tax year" })
        .exactOptional(),
      Value: z.number().meta({ description: "The reporting instructions' value" }).exactOptional(),
    })
    .exactOptional(),
})

export type ReportingInstruction = z.infer<typeof ReportingInstructionSchema>

export const RtiJobInstructionSchema = z.object({
  RtiJobInstruction: z
    .object({
      EarlierTaxYear: z
        .int32()
        .meta({ description: "The rti job instructions' earlier tax year" })
        .exactOptional(),
      Employer: z
        .object({
          '@href': z.string().meta({ description: "The links' href" }).exactOptional(),
          '@rel': z.string().meta({ description: "The links' target type" }).exactOptional(),
          '@title': z.string().meta({ description: "The links' title" }).exactOptional(),
        })
        .meta({ description: "The rti job instructions' employer" })
        .exactOptional(),
      FinalSubmissionForYear: z
        .boolean()
        .meta({ description: "The rti job instructions' final submission for year" })
        .exactOptional(),
      Generate: z
        .boolean()
        .meta({ description: "The rti job instructions' generate" })
        .exactOptional(),
      HoldingDate: z.iso
        .datetime({ offset: true })
        .meta({ description: "The rti job instructions' holding date" })
        .exactOptional(),
      LateReason: z
        .enum(['A', 'B', 'C', 'D', 'F', 'G', 'H'])
        .meta({ description: "The rti job instructions' late reason" })
        .exactOptional(),
      NoPaymentForPeriodFrom: z.iso
        .date()
        .meta({ description: "The rti job instructions' no payment for period from" })
        .exactOptional(),
      NoPaymentForPeriodTo: z.iso
        .date()
        .meta({ description: "The rti job instructions' no payment for period to" })
        .exactOptional(),
      PaySchedule: z
        .object({
          '@href': z.string().meta({ description: "The links' href" }).exactOptional(),
          '@rel': z.string().meta({ description: "The links' target type" }).exactOptional(),
          '@title': z.string().meta({ description: "The links' title" }).exactOptional(),
        })
        .meta({ description: "The rti job instructions' pay schedule" })
        .exactOptional(),
      PaymentDate: z.iso
        .date()
        .meta({ description: "The rti job instructions' payment date" })
        .exactOptional(),
      PeriodOfInactivityFrom: z.iso
        .date()
        .meta({ description: "The rti job instructions' period of inactivity from" })
        .exactOptional(),
      PeriodOfInactivityTo: z.iso
        .date()
        .meta({ description: "The rti job instructions' period of inactivity to" })
        .exactOptional(),
      RtiTransaction: z
        .object({
          '@href': z.string().meta({ description: "The links' href" }).exactOptional(),
          '@rel': z.string().meta({ description: "The links' target type" }).exactOptional(),
          '@title': z.string().meta({ description: "The links' title" }).exactOptional(),
        })
        .meta({ description: "The rti job instructions' rti transaction" })
        .exactOptional(),
      RtiType: z
        .string()
        .meta({ description: "The rti job instructions' rti type" })
        .exactOptional(),
      SchemeCeased: z.iso
        .date()
        .meta({ description: "The rti job instructions' scheme ceased" })
        .exactOptional(),
      TaxMonth: z
        .int32()
        .meta({ description: "The rti job instructions' tax month" })
        .exactOptional(),
      TaxYear: z
        .int32()
        .meta({ description: "The rti job instructions' tax year" })
        .exactOptional(),
      Timestamp: z.iso
        .datetime({ offset: true })
        .meta({ description: "The rti job instructions' timestamp" })
        .exactOptional(),
      Transmit: z
        .boolean()
        .meta({ description: "The rti job instructions' transmit" })
        .exactOptional(),
    })
    .exactOptional(),
})

export type RtiJobInstruction = z.infer<typeof RtiJobInstructionSchema>

export const RtiTransactionBaseSchema = z.object({
  RtiTransactionBase: z
    .object({
      EmployerCore: z
        .object({
          '@href': z.string().meta({ description: "The links' href" }).exactOptional(),
          '@rel': z.string().meta({ description: "The links' target type" }).exactOptional(),
          '@title': z.string().meta({ description: "The links' title" }).exactOptional(),
        })
        .meta({ description: "The rti transaction bases' employer core" })
        .exactOptional(),
      RequestData: z
        .string()
        .meta({ description: "The rti transaction bases' request data" })
        .exactOptional(),
      ResponseData: z
        .string()
        .meta({ description: "The rti transaction bases' response data" })
        .exactOptional(),
      RtiType: z
        .string()
        .meta({ description: "The rti transaction bases' rti type" })
        .exactOptional(),
      TaxYear: z
        .int32()
        .meta({ description: "The rti transaction bases' tax year" })
        .exactOptional(),
      Timestamp: z.iso
        .datetime({ offset: true })
        .meta({ description: "The rti transaction bases' timestamp" })
        .exactOptional(),
      TransactionStatus: z
        .enum(['New', 'RequestGenerated', 'CompletedWithError', 'CompletedWithSuccess', 'TimeOut'])
        .meta({ description: "The rti transaction bases' transaction status" })
        .exactOptional(),
      TransmissionDate: z.iso
        .datetime({ offset: true })
        .meta({ description: "The rti transaction bases' transmission date" })
        .exactOptional(),
    })
    .exactOptional(),
})

export type RtiTransactionBase = z.infer<typeof RtiTransactionBaseSchema>

export const SubContractorSchema = z.object({
  SubContractor: z
    .object({
      Address: z
        .object({
          Address1: z.string().meta({ description: "The addresss' line 1" }).exactOptional(),
          Address2: z.string().meta({ description: "The addresss' line 2" }).exactOptional(),
          Address3: z.string().meta({ description: "The addresss' line 3" }).exactOptional(),
          Address4: z.string().meta({ description: "The addresss' line 4" }).exactOptional(),
          Country: z.string().meta({ description: "The addresss' country" }).exactOptional(),
          Postcode: z.string().meta({ description: "The addresss' postcode" }).exactOptional(),
        })
        .meta({ description: "The sub contractors' address" })
        .exactOptional(),
      BankAccount: z
        .object({
          AccountName: z
            .string()
            .meta({ description: "The bank accounts' account name" })
            .exactOptional(),
          AccountNumber: z
            .string()
            .meta({ description: "The bank accounts' account number" })
            .exactOptional(),
          BranchName: z
            .string()
            .meta({ description: "The bank accounts' branch name" })
            .exactOptional(),
          Reference: z
            .string()
            .meta({ description: "The bank accounts' reference" })
            .exactOptional(),
          SortCode: z
            .string()
            .meta({ description: "The bank accounts' sort code" })
            .exactOptional(),
        })
        .meta({ description: "The sub contractors' bank account" })
        .exactOptional(),
      BusinessType: z
        .enum(['SoleTrader', 'Company', 'Partnership', 'Trust'])
        .meta({ description: "The sub contractors' business type" })
        .exactOptional(),
      CompanyName: z
        .string()
        .meta({ description: "The sub contractors' company name" })
        .exactOptional(),
      CompanyRegistrationNumber: z
        .string()
        .meta({ description: "The sub contractors' company registration number" })
        .exactOptional(),
      Deactivated: z
        .boolean()
        .meta({ description: "The sub contractors' deactivated" })
        .exactOptional(),
      EffectiveDate: z.iso
        .date()
        .meta({ description: "The sub contractors' effective date" })
        .exactOptional(),
      FirstName: z
        .string()
        .meta({ description: "The sub contractors' first name" })
        .exactOptional(),
      Initials: z.string().meta({ description: "The sub contractors' initials" }).exactOptional(),
      LastName: z.string().meta({ description: "The sub contractors' last name" }).exactOptional(),
      MetaData: z
        .object({})
        .meta({ description: "The sub contractors' meta data" })
        .exactOptional(),
      MiddleName: z
        .string()
        .meta({ description: "The sub contractors' middle name" })
        .exactOptional(),
      NextRevisionDate: z.iso
        .date()
        .meta({ description: "The sub contractors' next revision date" })
        .exactOptional(),
      NiNumber: z.string().meta({ description: "The sub contractors' ni number" }).exactOptional(),
      PartnershipName: z
        .string()
        .meta({ description: "The sub contractors' partnership name" })
        .exactOptional(),
      PartnershipUniqueTaxReference: z
        .string()
        .meta({ description: "The sub contractors' partnership unique tax reference" })
        .exactOptional(),
      PayFrequency: z
        .enum(['Monthly', 'Weekly'])
        .meta({ description: "The sub contractors' pay frequency" })
        .exactOptional(),
      PaymentMethod: z
        .enum(['NotSet', 'Cash', 'Cheque', 'BACS', 'FasterPayments', 'Other'])
        .meta({ description: "The sub contractors' payment method" })
        .exactOptional(),
      Region: z
        .enum(['NotSet', 'England', 'Scotland', 'Wales'])
        .meta({ description: "The sub contractors' region" })
        .exactOptional(),
      Revision: z.int32().meta({ description: "The sub contractors' revision" }).exactOptional(),
      TaxationStatus: z
        .enum(['Unmatched', 'Net', 'Gross'])
        .meta({ description: "The sub contractors' taxation status" })
        .exactOptional(),
      Telephone: z.string().meta({ description: "The sub contractors' telephone" }).exactOptional(),
      Territory: z
        .literal('UnitedKingdom')
        .meta({ description: "The sub contractors' territory" })
        .exactOptional(),
      Title: z.string().meta({ description: "The sub contractors' title" }).exactOptional(),
      TradingName: z
        .string()
        .meta({ description: "The sub contractors' trading name" })
        .exactOptional(),
      UniqueTaxReference: z
        .string()
        .meta({ description: "The sub contractors' unique tax reference" })
        .exactOptional(),
      VatRegistered: z
        .boolean()
        .meta({ description: "The sub contractors' vat registered" })
        .exactOptional(),
      VatRegistrationNumber: z
        .string()
        .meta({ description: "The sub contractors' vat registration number" })
        .exactOptional(),
      VerificationDate: z.iso
        .datetime({ offset: true })
        .meta({ description: "The sub contractors' verification date" })
        .exactOptional(),
      VerificationNumber: z
        .string()
        .meta({ description: "The sub contractors' verification number" })
        .exactOptional(),
      WorksNumber: z
        .string()
        .meta({ description: "The sub contractors' works number" })
        .exactOptional(),
    })
    .exactOptional(),
})

export type SubContractor = z.infer<typeof SubContractorSchema>

export const TagSchema = z.object({
  Tag: z
    .object({
      Created: z.iso
        .datetime({ offset: true })
        .meta({ description: "The tags' created" })
        .exactOptional(),
      TaggedItem: z
        .object({
          '@href': z.string().meta({ description: "The links' href" }).exactOptional(),
          '@rel': z.string().meta({ description: "The links' target type" }).exactOptional(),
          '@title': z.string().meta({ description: "The links' title" }).exactOptional(),
        })
        .meta({ description: "The tags' tagged item" })
        .exactOptional(),
      Text: z.string().meta({ description: "The tags' text" }).exactOptional(),
    })
    .exactOptional(),
})

export type Tag = z.infer<typeof TagSchema>

export const ThirdPartyJobInstructionSchema = z.object({
  ThirdPartyJobInstruction: z
    .object({
      EmployerHref: z
        .string()
        .meta({ description: "The third party job instructions' employer href" })
        .exactOptional(),
      HoldingDate: z.iso
        .datetime({ offset: true })
        .meta({ description: "The third party job instructions' holding date" })
        .exactOptional(),
      InstructionType: z
        .string()
        .meta({ description: "The third party job instructions' instruction type" })
        .exactOptional(),
      MetaData: z
        .object({})
        .meta({ description: "The third party job instructions' meta data" })
        .exactOptional(),
      PayLoad: z
        .string()
        .meta({ description: "The third party job instructions' pay load" })
        .exactOptional(),
    })
    .exactOptional(),
})

export type ThirdPartyJobInstruction = z.infer<typeof ThirdPartyJobInstructionSchema>

export const ThirdPartyTransactionSchema = z.any()

export type ThirdPartyTransaction = z.infer<typeof ThirdPartyTransactionSchema>

export const TransformDefinitionSchema = z.object({
  TransformDefinition: z
    .object({
      Active: z
        .boolean()
        .meta({ description: "The transform definitions' active" })
        .exactOptional(),
      ContentType: z
        .string()
        .meta({ description: "The transform definitions' content type" })
        .exactOptional(),
      Definition: z
        .string()
        .meta({ description: "The transform definitions' definition" })
        .exactOptional(),
      DefinitionType: z
        .string()
        .meta({ description: "The transform definitions' definition type" })
        .exactOptional(),
      Readonly: z
        .boolean()
        .meta({ description: "The transform definitions' readonly" })
        .exactOptional(),
      SupportedReports: z
        .string()
        .meta({ description: "The transform definitions' supported reports" })
        .exactOptional(),
      TaxYear: z
        .int32()
        .meta({ description: "The transform definitions' tax year" })
        .exactOptional(),
      Title: z.string().meta({ description: "The transform definitions' title" }).exactOptional(),
      Version: z
        .string()
        .meta({ description: "The transform definitions' version" })
        .exactOptional(),
    })
    .exactOptional(),
})

export type TransformDefinition = z.infer<typeof TransformDefinitionSchema>

export const UserSchema = z.object({
  User: z
    .object({
      MetaData: z.object({}).meta({ description: "The users' meta data" }).exactOptional(),
      Permissions: z
        .object({
          Permission: z
            .array(
              z.object({
                '@href': z.string().meta({ description: "The links' href" }).exactOptional(),
                '@rel': z.string().meta({ description: "The links' target type" }).exactOptional(),
                '@title': z.string().meta({ description: "The links' title" }).exactOptional(),
              }),
            )
            .exactOptional(),
        })
        .meta({ description: "The users' permissions" })
        .exactOptional(),
      Roles: z
        .object({ Role: z.array(z.string()).exactOptional() })
        .meta({ description: "The users' roles" })
        .exactOptional(),
      UserIdentifier: z
        .string()
        .meta({ description: "The users' user identifier" })
        .exactOptional(),
    })
    .exactOptional(),
})

export type User = z.infer<typeof UserSchema>

export const AEAssessmentRequestBody = {
  content: { 'application/json': { schema: AEAssessmentSchema } },
  description: 'The auto enrolment assessment object.',
  required: true,
}
export const CisInstructionRequestBody = {
  content: { 'application/json': { schema: CisInstructionSchema } },
  description: 'The CIS instruction object.',
  required: true,
}
export const CisLineTypeRequestBody = {
  content: { 'application/json': { schema: CisLineTypeSchema } },
  description: 'The CIS line type object.',
  required: true,
}
export const EmployeeRequestBody = {
  content: { 'application/json': { schema: EmployeeSchema } },
  description: 'The employee object.',
  required: true,
}
export const EmployerRequestBody = {
  content: { 'application/json': { schema: EmployerSchema } },
  description: 'The employer object.',
  required: true,
}
export const HolidaySchemeRequestBody = {
  content: { 'application/json': { schema: HolidaySchemeSchema } },
  description: 'The holiday scheme object.',
  required: true,
}
export const NominalCodeRequestBody = {
  content: { 'application/json': { schema: NominalCodeSchema } },
  description: 'The nominal code object.',
  required: true,
}
export const PayCodeRequestBody = {
  content: { 'application/json': { schema: PayCodeSchema } },
  description: 'The pay code object.',
  required: true,
}
export const PayInstructionRequestBody = {
  content: { 'application/json': { schema: PayInstructionSchema } },
  description: 'The pay instruction object.',
  required: true,
}
export const PayScheduleRequestBody = {
  content: { 'application/json': { schema: PayScheduleSchema } },
  description: 'The pay schedule object.',
  required: true,
}
export const PensionRequestBody = {
  content: { 'application/json': { schema: PensionSchema } },
  description: 'The pension object.',
  required: true,
}
export const ReportDefinitionRequestBody = {
  content: { 'application/json': { schema: ReportDefinitionSchema } },
  description: 'The report definition object.',
  required: true,
}
export const ReportingInstructionRequestBody = {
  content: { 'application/json': { schema: ReportingInstructionSchema } },
  description: 'The reporting instruction object.',
  required: true,
}
export const SubContractorRequestBody = {
  content: { 'application/json': { schema: SubContractorSchema } },
  description: 'The sub contractor object.',
  required: true,
}
export const TransformDefinitionRequestBody = {
  content: { 'application/json': { schema: TransformDefinitionSchema } },
  description: 'The transform definition object to be executed against the report data.',
  required: true,
}

export const getEmployerEmployerIdHandler = defineHandler({
  param: z.object({ EmployerId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: EmployerSchema,
})

export const putEmployerEmployerIdHandler = defineHandler({
  param: z.object({ EmployerId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  json: EmployerSchema,
  response: EmployerSchema,
})

export const deleteEmployerEmployerIdHandler = defineHandler({
  param: z.object({ EmployerId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
})

export const patchEmployerEmployerIdHandler = defineHandler({
  param: z.object({ EmployerId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  json: EmployerSchema,
  response: EmployerSchema,
})

export const getEmployerEmployerIdCisLineTypeCisLineTypeIdHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), CisLineTypeId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: CisLineTypeSchema,
})

export const putEmployerEmployerIdCisLineTypeCisLineTypeIdHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), CisLineTypeId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  json: CisLineTypeSchema,
  response: CisLineTypeSchema,
})

export const deleteEmployerEmployerIdCisLineTypeCisLineTypeIdHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), CisLineTypeId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
})

export const getEmployerEmployerIdCisLineTypeCisLineTypeIdTagTagIdHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), CisLineTypeId: z.string(), TagId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: TagSchema,
})

export const putEmployerEmployerIdCisLineTypeCisLineTypeIdTagTagIdHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), CisLineTypeId: z.string(), TagId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: TagSchema,
})

export const deleteEmployerEmployerIdCisLineTypeCisLineTypeIdTagTagIdHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), CisLineTypeId: z.string(), TagId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
})

export const getEmployerEmployerIdCisLineTypeCisLineTypeIdTagsHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), CisLineTypeId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: LinkCollectionSchema,
})

export const getEmployerEmployerIdCisLineTypesHandler = defineHandler({
  param: z.object({ EmployerId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: LinkCollectionSchema,
})

export const postEmployerEmployerIdCisLineTypesHandler = defineHandler({
  param: z.object({ EmployerId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  json: CisLineTypeSchema,
  response: LinkSchema,
})

export const getEmployerEmployerIdCisLineTypesTagTagIdHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), TagId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: LinkCollectionSchema,
})

export const getEmployerEmployerIdCisLineTypesTagsHandler = defineHandler({
  param: z.object({ EmployerId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: LinkCollectionSchema,
})

export const getEmployerEmployerIdCisTransactionCisTransactionIdHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), CisTransactionId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: CisTransactionSchema,
})

export const deleteEmployerEmployerIdCisTransactionCisTransactionIdHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), CisTransactionId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
})

export const getEmployerEmployerIdCisTransactionsHandler = defineHandler({
  param: z.object({ EmployerId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: LinkCollectionSchema,
})

export const getEmployerEmployerIdDpsMessageDpsMessageIdHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), DpsMessageId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: DpsMessageSchema,
})

export const putEmployerEmployerIdDpsMessageDpsMessageIdHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), DpsMessageId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: DpsMessageSchema,
})

export const deleteEmployerEmployerIdDpsMessageDpsMessageIdHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), DpsMessageId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
})

export const patchEmployerEmployerIdDpsMessageDpsMessageIdHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), DpsMessageId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: DpsMessageSchema,
})

export const getEmployerEmployerIdDpsMessagesHandler = defineHandler({
  param: z.object({ EmployerId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: LinkCollectionSchema,
})

export const postEmployerEmployerIdDpsMessagesHandler = defineHandler({
  param: z.object({ EmployerId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: LinkSchema,
})

export const getEmployerEmployerIdEmployeeEmployeeIdHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), EmployeeId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: EmployeeSchema,
})

export const putEmployerEmployerIdEmployeeEmployeeIdHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), EmployeeId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  json: EmployeeSchema,
  response: EmployeeSchema,
})

export const deleteEmployerEmployerIdEmployeeEmployeeIdHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), EmployeeId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
})

export const patchEmployerEmployerIdEmployeeEmployeeIdHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), EmployeeId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  json: EmployeeSchema,
  response: EmployeeSchema,
})

export const getEmployerEmployerIdEmployeeEmployeeIdAEAssessmentAEAssessmentIdHandler =
  defineHandler({
    param: z.object({ EmployerId: z.string(), EmployeeId: z.string(), AEAssessmentId: z.string() }),
    header: z.object({
      authorization: z.string().default('Auto'),
      'api-version': z.string().default('default'),
    }),
    response: AEAssessmentSchema,
  })

export const putEmployerEmployerIdEmployeeEmployeeIdAEAssessmentAEAssessmentIdHandler =
  defineHandler({
    param: z.object({ EmployerId: z.string(), EmployeeId: z.string(), AEAssessmentId: z.string() }),
    header: z.object({
      authorization: z.string().default('Auto'),
      'api-version': z.string().default('default'),
    }),
    json: AEAssessmentSchema,
    response: AEAssessmentSchema,
  })

export const deleteEmployerEmployerIdEmployeeEmployeeIdAEAssessmentAEAssessmentIdHandler =
  defineHandler({
    param: z.object({ EmployerId: z.string(), EmployeeId: z.string(), AEAssessmentId: z.string() }),
    header: z.object({
      authorization: z.string().default('Auto'),
      'api-version': z.string().default('default'),
    }),
  })

export const getEmployerEmployerIdEmployeeEmployeeIdAEAssessmentsHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), EmployeeId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: LinkCollectionSchema,
})

export const postEmployerEmployerIdEmployeeEmployeeIdAEAssessmentsHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), EmployeeId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  json: AEAssessmentSchema,
  response: LinkSchema,
})

export const getEmployerEmployerIdEmployeeEmployeeIdCommentariesHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), EmployeeId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: LinkCollectionSchema,
})

export const getEmployerEmployerIdEmployeeEmployeeIdCommentaryCommentaryIdHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), EmployeeId: z.string(), CommentaryId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: CommentarySchema,
})

export const getEmployerEmployerIdEmployeeEmployeeIdJournalLinesHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), EmployeeId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: LinkCollectionSchema,
})

export const getEmployerEmployerIdEmployeeEmployeeIdPayInstructionPayInstructionIdHandler =
  defineHandler({
    param: z.object({
      EmployerId: z.string(),
      EmployeeId: z.string(),
      PayInstructionId: z.string(),
    }),
    header: z.object({
      authorization: z.string().default('Auto'),
      'api-version': z.string().default('default'),
    }),
    response: PayInstructionSchema,
  })

export const putEmployerEmployerIdEmployeeEmployeeIdPayInstructionPayInstructionIdHandler =
  defineHandler({
    param: z.object({
      EmployerId: z.string(),
      EmployeeId: z.string(),
      PayInstructionId: z.string(),
    }),
    header: z.object({
      authorization: z.string().default('Auto'),
      'api-version': z.string().default('default'),
    }),
    json: PayInstructionSchema,
    response: PayInstructionSchema,
  })

export const deleteEmployerEmployerIdEmployeeEmployeeIdPayInstructionPayInstructionIdHandler =
  defineHandler({
    param: z.object({
      EmployerId: z.string(),
      EmployeeId: z.string(),
      PayInstructionId: z.string(),
    }),
    header: z.object({
      authorization: z.string().default('Auto'),
      'api-version': z.string().default('default'),
    }),
  })

export const patchEmployerEmployerIdEmployeeEmployeeIdPayInstructionPayInstructionIdHandler =
  defineHandler({
    param: z.object({
      EmployerId: z.string(),
      EmployeeId: z.string(),
      PayInstructionId: z.string(),
    }),
    header: z.object({
      authorization: z.string().default('Auto'),
      'api-version': z.string().default('default'),
    }),
    json: PayInstructionSchema,
    response: PayInstructionSchema,
  })

export const getEmployerEmployerIdEmployeeEmployeeIdPayInstructionPayInstructionIdTagTagIdHandler =
  defineHandler({
    param: z.object({
      EmployerId: z.string(),
      EmployeeId: z.string(),
      PayInstructionId: z.string(),
      TagId: z.string(),
    }),
    header: z.object({
      authorization: z.string().default('Auto'),
      'api-version': z.string().default('default'),
    }),
    response: TagSchema,
  })

export const putEmployerEmployerIdEmployeeEmployeeIdPayInstructionPayInstructionIdTagTagIdHandler =
  defineHandler({
    param: z.object({
      EmployerId: z.string(),
      EmployeeId: z.string(),
      PayInstructionId: z.string(),
      TagId: z.string(),
    }),
    header: z.object({
      authorization: z.string().default('Auto'),
      'api-version': z.string().default('default'),
    }),
    response: TagSchema,
  })

export const deleteEmployerEmployerIdEmployeeEmployeeIdPayInstructionPayInstructionIdTagTagIdHandler =
  defineHandler({
    param: z.object({
      EmployerId: z.string(),
      EmployeeId: z.string(),
      PayInstructionId: z.string(),
      TagId: z.string(),
    }),
    header: z.object({
      authorization: z.string().default('Auto'),
      'api-version': z.string().default('default'),
    }),
  })

export const getEmployerEmployerIdEmployeeEmployeeIdPayInstructionPayInstructionIdTagsHandler =
  defineHandler({
    param: z.object({
      EmployerId: z.string(),
      EmployeeId: z.string(),
      PayInstructionId: z.string(),
    }),
    header: z.object({
      authorization: z.string().default('Auto'),
      'api-version': z.string().default('default'),
    }),
    response: LinkCollectionSchema,
  })

export const getEmployerEmployerIdEmployeeEmployeeIdPayInstructionsHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), EmployeeId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: LinkCollectionSchema,
})

export const postEmployerEmployerIdEmployeeEmployeeIdPayInstructionsHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), EmployeeId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  json: PayInstructionSchema,
  response: LinkSchema,
})

export const getEmployerEmployerIdEmployeeEmployeeIdPayInstructionsTagTagIdHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), EmployeeId: z.string(), TagId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: LinkCollectionSchema,
})

export const getEmployerEmployerIdEmployeeEmployeeIdPayInstructionsTagsHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), EmployeeId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: LinkCollectionSchema,
})

export const getEmployerEmployerIdEmployeeEmployeeIdPayLinePayLineIdHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), EmployeeId: z.string(), PayLineId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: PayLineSchema,
})

export const getEmployerEmployerIdEmployeeEmployeeIdPayLinePayLineIdTagTagIdHandler = defineHandler(
  {
    param: z.object({
      EmployerId: z.string(),
      EmployeeId: z.string(),
      PayLineId: z.string(),
      TagId: z.string(),
    }),
    header: z.object({
      authorization: z.string().default('Auto'),
      'api-version': z.string().default('default'),
    }),
    response: TagSchema,
  },
)

export const putEmployerEmployerIdEmployeeEmployeeIdPayLinePayLineIdTagTagIdHandler = defineHandler(
  {
    param: z.object({
      EmployerId: z.string(),
      EmployeeId: z.string(),
      PayLineId: z.string(),
      TagId: z.string(),
    }),
    header: z.object({
      authorization: z.string().default('Auto'),
      'api-version': z.string().default('default'),
    }),
    response: TagSchema,
  },
)

export const deleteEmployerEmployerIdEmployeeEmployeeIdPayLinePayLineIdTagTagIdHandler =
  defineHandler({
    param: z.object({
      EmployerId: z.string(),
      EmployeeId: z.string(),
      PayLineId: z.string(),
      TagId: z.string(),
    }),
    header: z.object({
      authorization: z.string().default('Auto'),
      'api-version': z.string().default('default'),
    }),
  })

export const getEmployerEmployerIdEmployeeEmployeeIdPayLinePayLineIdTagsHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), EmployeeId: z.string(), PayLineId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: LinkCollectionSchema,
})

export const getEmployerEmployerIdEmployeeEmployeeIdPayLinesHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), EmployeeId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: LinkCollectionSchema,
})

export const getEmployerEmployerIdEmployeeEmployeeIdPayLinesTagTagIdHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), EmployeeId: z.string(), TagId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: LinkCollectionSchema,
})

export const getEmployerEmployerIdEmployeeEmployeeIdPayLinesTagsHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), EmployeeId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: LinkCollectionSchema,
})

export const getEmployerEmployerIdEmployeeEmployeeIdPayRunsHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), EmployeeId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: LinkCollectionSchema,
})

export const getEmployerEmployerIdEmployeeEmployeeIdRevisionRevisionNumberHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), EmployeeId: z.string(), RevisionNumber: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: EmployeeSchema,
})

export const deleteEmployerEmployerIdEmployeeEmployeeIdRevisionRevisionNumberHandler =
  defineHandler({
    param: z.object({ EmployerId: z.string(), EmployeeId: z.string(), RevisionNumber: z.string() }),
    header: z.object({
      authorization: z.string().default('Auto'),
      'api-version': z.string().default('default'),
    }),
  })

export const getEmployerEmployerIdEmployeeEmployeeIdRevisionRevisionNumberSummaryHandler =
  defineHandler({
    param: z.object({ EmployerId: z.string(), EmployeeId: z.string(), RevisionNumber: z.string() }),
    header: z.object({
      authorization: z.string().default('Auto'),
      'api-version': z.string().default('default'),
    }),
    response: EmployeeSummarySchema,
  })

export const getEmployerEmployerIdEmployeeEmployeeIdRevisionsHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), EmployeeId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: LinkCollectionSchema,
})

export const getEmployerEmployerIdEmployeeEmployeeIdRevisionsSummaryHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), EmployeeId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: LinkCollectionSchema,
})

export const getEmployerEmployerIdEmployeeEmployeeIdSecretSecretIdHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), EmployeeId: z.string(), SecretId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: EmployeeSecretSchema,
})

export const putEmployerEmployerIdEmployeeEmployeeIdSecretSecretIdHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), EmployeeId: z.string(), SecretId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: EmployeeSecretSchema,
})

export const deleteEmployerEmployerIdEmployeeEmployeeIdSecretSecretIdHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), EmployeeId: z.string(), SecretId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
})

export const getEmployerEmployerIdEmployeeEmployeeIdSecretsHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), EmployeeId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: LinkCollectionSchema,
})

export const postEmployerEmployerIdEmployeeEmployeeIdSecretsHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), EmployeeId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: LinkSchema,
})

export const getEmployerEmployerIdEmployeeEmployeeIdSummaryHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), EmployeeId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: EmployeeSummarySchema,
})

export const getEmployerEmployerIdEmployeeEmployeeIdTagTagIdHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), EmployeeId: z.string(), TagId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: TagSchema,
})

export const putEmployerEmployerIdEmployeeEmployeeIdTagTagIdHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), EmployeeId: z.string(), TagId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: TagSchema,
})

export const deleteEmployerEmployerIdEmployeeEmployeeIdTagTagIdHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), EmployeeId: z.string(), TagId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
})

export const getEmployerEmployerIdEmployeeEmployeeIdTagTagIdEffectiveDateHandler = defineHandler({
  param: z.object({
    EmployerId: z.string(),
    EmployeeId: z.string(),
    TagId: z.string(),
    EffectiveDate: z.iso.date(),
  }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: TagSchema,
})

export const getEmployerEmployerIdEmployeeEmployeeIdTagsHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), EmployeeId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: LinkCollectionSchema,
})

export const getEmployerEmployerIdEmployeeEmployeeIdTagsEffectiveDateHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), EmployeeId: z.string(), EffectiveDate: z.iso.date() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: LinkCollectionSchema,
})

export const getEmployerEmployerIdEmployeeEmployeeIdEffectiveDateHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), EmployeeId: z.string(), EffectiveDate: z.iso.date() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: EmployeeSchema,
})

export const deleteEmployerEmployerIdEmployeeEmployeeIdEffectiveDateHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), EmployeeId: z.string(), EffectiveDate: z.iso.date() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
})

export const getEmployerEmployerIdEmployeeEmployeeIdEffectiveDateSummaryHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), EmployeeId: z.string(), EffectiveDate: z.iso.date() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: EmployeeSummarySchema,
})

export const getEmployerEmployerIdEmployeesHandler = defineHandler({
  param: z.object({ EmployerId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: LinkCollectionSchema,
})

export const postEmployerEmployerIdEmployeesHandler = defineHandler({
  param: z.object({ EmployerId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  json: EmployeeSchema,
  response: LinkSchema,
})

export const getEmployerEmployerIdEmployeesSummaryHandler = defineHandler({
  param: z.object({ EmployerId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: LinkCollectionSchema,
})

export const getEmployerEmployerIdEmployeesTagTagIdHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), TagId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: LinkCollectionSchema,
})

export const getEmployerEmployerIdEmployeesTagsHandler = defineHandler({
  param: z.object({ EmployerId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: LinkCollectionSchema,
})

export const getEmployerEmployerIdEmployeesEffectiveDateHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), EffectiveDate: z.iso.date() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: LinkCollectionSchema,
})

export const getEmployerEmployerIdEmployeesEffectiveDateSummaryHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), EffectiveDate: z.iso.date() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: LinkCollectionSchema,
})

export const getEmployerEmployerIdHolidaySchemeHolidaySchemeIdHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), HolidaySchemeId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: HolidaySchemeSchema,
})

export const putEmployerEmployerIdHolidaySchemeHolidaySchemeIdHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), HolidaySchemeId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  json: HolidaySchemeSchema,
  response: HolidaySchemeSchema,
})

export const deleteEmployerEmployerIdHolidaySchemeHolidaySchemeIdHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), HolidaySchemeId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
})

export const patchEmployerEmployerIdHolidaySchemeHolidaySchemeIdHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), HolidaySchemeId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  json: HolidaySchemeSchema,
  response: HolidaySchemeSchema,
})

export const getEmployerEmployerIdHolidaySchemeHolidaySchemeIdRevisionRevisionNumberHandler =
  defineHandler({
    param: z.object({
      EmployerId: z.string(),
      HolidaySchemeId: z.string(),
      RevisionNumber: z.string(),
    }),
    header: z.object({
      authorization: z.string().default('Auto'),
      'api-version': z.string().default('default'),
    }),
    response: HolidaySchemeSchema,
  })

export const deleteEmployerEmployerIdHolidaySchemeHolidaySchemeIdRevisionRevisionNumberHandler =
  defineHandler({
    param: z.object({
      EmployerId: z.string(),
      HolidaySchemeId: z.string(),
      RevisionNumber: z.string(),
    }),
    header: z.object({
      authorization: z.string().default('Auto'),
      'api-version': z.string().default('default'),
    }),
  })

export const getEmployerEmployerIdHolidaySchemeHolidaySchemeIdRevisionsHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), HolidaySchemeId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: LinkCollectionSchema,
})

export const getEmployerEmployerIdHolidaySchemeHolidaySchemeIdTagTagIdHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), HolidaySchemeId: z.string(), TagId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: TagSchema,
})

export const putEmployerEmployerIdHolidaySchemeHolidaySchemeIdTagTagIdHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), HolidaySchemeId: z.string(), TagId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: TagSchema,
})

export const deleteEmployerEmployerIdHolidaySchemeHolidaySchemeIdTagTagIdHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), HolidaySchemeId: z.string(), TagId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
})

export const getEmployerEmployerIdHolidaySchemeHolidaySchemeIdTagTagIdEffectiveDateHandler =
  defineHandler({
    param: z.object({
      EmployerId: z.string(),
      HolidaySchemeId: z.string(),
      TagId: z.string(),
      EffectiveDate: z.iso.date(),
    }),
    header: z.object({
      authorization: z.string().default('Auto'),
      'api-version': z.string().default('default'),
    }),
    response: TagSchema,
  })

export const getEmployerEmployerIdHolidaySchemeHolidaySchemeIdTagsHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), HolidaySchemeId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: LinkCollectionSchema,
})

export const getEmployerEmployerIdHolidaySchemeHolidaySchemeIdTagsEffectiveDateHandler =
  defineHandler({
    param: z.object({
      EmployerId: z.string(),
      HolidaySchemeId: z.string(),
      EffectiveDate: z.iso.date(),
    }),
    header: z.object({
      authorization: z.string().default('Auto'),
      'api-version': z.string().default('default'),
    }),
    response: LinkCollectionSchema,
  })

export const getEmployerEmployerIdHolidaySchemeHolidaySchemeIdEffectiveDateHandler = defineHandler({
  param: z.object({
    EmployerId: z.string(),
    HolidaySchemeId: z.string(),
    EffectiveDate: z.iso.date(),
  }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: HolidaySchemeSchema,
})

export const deleteEmployerEmployerIdHolidaySchemeHolidaySchemeIdEffectiveDateHandler =
  defineHandler({
    param: z.object({
      EmployerId: z.string(),
      HolidaySchemeId: z.string(),
      EffectiveDate: z.iso.date(),
    }),
    header: z.object({
      authorization: z.string().default('Auto'),
      'api-version': z.string().default('default'),
    }),
  })

export const getEmployerEmployerIdHolidaySchemesHandler = defineHandler({
  param: z.object({ EmployerId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: LinkCollectionSchema,
})

export const postEmployerEmployerIdHolidaySchemesHandler = defineHandler({
  param: z.object({ EmployerId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  json: HolidaySchemeSchema,
  response: LinkSchema,
})

export const getEmployerEmployerIdHolidaySchemesTagTagIdHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), TagId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: LinkCollectionSchema,
})

export const getEmployerEmployerIdHolidaySchemesTagsHandler = defineHandler({
  param: z.object({ EmployerId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: LinkCollectionSchema,
})

export const getEmployerEmployerIdHolidaySchemesEffectiveDateHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), EffectiveDate: z.iso.date() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: LinkCollectionSchema,
})

export const getEmployerEmployerIdJournalInstructionJournalInstructionIdHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), JournalInstructionId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: JournalInstructionSchema,
})

export const putEmployerEmployerIdJournalInstructionJournalInstructionIdHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), JournalInstructionId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: JournalInstructionSchema,
})

export const deleteEmployerEmployerIdJournalInstructionJournalInstructionIdHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), JournalInstructionId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
})

export const getEmployerEmployerIdJournalInstructionsHandler = defineHandler({
  param: z.object({ EmployerId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: LinkCollectionSchema,
})

export const postEmployerEmployerIdJournalInstructionsHandler = defineHandler({
  param: z.object({ EmployerId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: LinkSchema,
})

export const getEmployerEmployerIdJournalLineJournalLineIdHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), JournalLineId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: JournalLineSchema,
})

export const getEmployerEmployerIdJournalLineJournalLineIdTagTagIdHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), JournalLineId: z.string(), TagId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: TagSchema,
})

export const putEmployerEmployerIdJournalLineJournalLineIdTagTagIdHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), JournalLineId: z.string(), TagId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: TagSchema,
})

export const deleteEmployerEmployerIdJournalLineJournalLineIdTagTagIdHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), JournalLineId: z.string(), TagId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
})

export const getEmployerEmployerIdJournalLineJournalLineIdTagsHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), JournalLineId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: LinkCollectionSchema,
})

export const getEmployerEmployerIdJournalLinesHandler = defineHandler({
  param: z.object({ EmployerId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: LinkCollectionSchema,
})

export const getEmployerEmployerIdJournalLinesTagTagIdHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), TagId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: LinkCollectionSchema,
})

export const getEmployerEmployerIdJournalLinesTagsHandler = defineHandler({
  param: z.object({ EmployerId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: LinkCollectionSchema,
})

export const getEmployerEmployerIdNominalCodeNominalCodeIdHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), NominalCodeId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: NominalCodeSchema,
})

export const putEmployerEmployerIdNominalCodeNominalCodeIdHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), NominalCodeId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  json: NominalCodeSchema,
  response: NominalCodeSchema,
})

export const deleteEmployerEmployerIdNominalCodeNominalCodeIdHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), NominalCodeId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
})

export const getEmployerEmployerIdNominalCodeNominalCodeIdPayCodesHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), NominalCodeId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: LinkCollectionSchema,
})

export const getEmployerEmployerIdNominalCodesHandler = defineHandler({
  param: z.object({ EmployerId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: LinkCollectionSchema,
})

export const postEmployerEmployerIdNominalCodesHandler = defineHandler({
  param: z.object({ EmployerId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  json: NominalCodeSchema,
  response: LinkSchema,
})

export const getEmployerEmployerIdPayCodePayCodeIdHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), PayCodeId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: PayCodeSchema,
})

export const putEmployerEmployerIdPayCodePayCodeIdHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), PayCodeId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  json: PayCodeSchema,
  response: PayCodeSchema,
})

export const deleteEmployerEmployerIdPayCodePayCodeIdHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), PayCodeId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
})

export const patchEmployerEmployerIdPayCodePayCodeIdHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), PayCodeId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  json: PayCodeSchema,
  response: PayCodeSchema,
})

export const getEmployerEmployerIdPayCodePayCodeIdRevisionRevisionNumberHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), PayCodeId: z.string(), RevisionNumber: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: PayCodeSchema,
})

export const deleteEmployerEmployerIdPayCodePayCodeIdRevisionRevisionNumberHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), PayCodeId: z.string(), RevisionNumber: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
})

export const getEmployerEmployerIdPayCodePayCodeIdRevisionsHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), PayCodeId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: LinkCollectionSchema,
})

export const getEmployerEmployerIdPayCodePayCodeIdTagTagIdHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), PayCodeId: z.string(), TagId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: TagSchema,
})

export const putEmployerEmployerIdPayCodePayCodeIdTagTagIdHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), PayCodeId: z.string(), TagId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: TagSchema,
})

export const deleteEmployerEmployerIdPayCodePayCodeIdTagTagIdHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), PayCodeId: z.string(), TagId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
})

export const getEmployerEmployerIdPayCodePayCodeIdTagsHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), PayCodeId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: LinkCollectionSchema,
})

export const getEmployerEmployerIdPayCodePayCodeIdEffectiveDateHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), PayCodeId: z.string(), EffectiveDate: z.iso.date() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: PayCodeSchema,
})

export const deleteEmployerEmployerIdPayCodePayCodeIdEffectiveDateHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), PayCodeId: z.string(), EffectiveDate: z.iso.date() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
})

export const getEmployerEmployerIdPayCodesHandler = defineHandler({
  param: z.object({ EmployerId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: LinkCollectionSchema,
})

export const postEmployerEmployerIdPayCodesHandler = defineHandler({
  param: z.object({ EmployerId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  json: PayCodeSchema,
  response: LinkSchema,
})

export const getEmployerEmployerIdPayCodesTagTagIdHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), TagId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: LinkCollectionSchema,
})

export const getEmployerEmployerIdPayCodesTagsHandler = defineHandler({
  param: z.object({ EmployerId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: LinkCollectionSchema,
})

export const getEmployerEmployerIdPayCodesEffectiveDateHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), EffectiveDate: z.iso.date() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: LinkCollectionSchema,
})

export const getEmployerEmployerIdPaySchedulePayScheduleIdHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), PayScheduleId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: PayScheduleSchema,
})

export const putEmployerEmployerIdPaySchedulePayScheduleIdHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), PayScheduleId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  json: PayScheduleSchema,
  response: PayScheduleSchema,
})

export const deleteEmployerEmployerIdPaySchedulePayScheduleIdHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), PayScheduleId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
})

export const getEmployerEmployerIdPaySchedulePayScheduleIdEmployeesHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), PayScheduleId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: LinkCollectionSchema,
})

export const getEmployerEmployerIdPaySchedulePayScheduleIdEmployeesEffectiveDateHandler =
  defineHandler({
    param: z.object({
      EmployerId: z.string(),
      PayScheduleId: z.string(),
      EffectiveDate: z.iso.date(),
    }),
    header: z.object({
      authorization: z.string().default('Auto'),
      'api-version': z.string().default('default'),
    }),
    response: LinkCollectionSchema,
  })

export const getEmployerEmployerIdPaySchedulePayScheduleIdPayRunPayRunIdHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), PayScheduleId: z.string(), PayRunId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: PayRunSchema,
})

export const deleteEmployerEmployerIdPaySchedulePayScheduleIdPayRunPayRunIdHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), PayScheduleId: z.string(), PayRunId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
})

export const getEmployerEmployerIdPaySchedulePayScheduleIdPayRunPayRunIdAEAssessmentsHandler =
  defineHandler({
    param: z.object({ EmployerId: z.string(), PayScheduleId: z.string(), PayRunId: z.string() }),
    header: z.object({
      authorization: z.string().default('Auto'),
      'api-version': z.string().default('default'),
    }),
    response: LinkCollectionSchema,
  })

export const getEmployerEmployerIdPaySchedulePayScheduleIdPayRunPayRunIdCommentariesHandler =
  defineHandler({
    param: z.object({ EmployerId: z.string(), PayScheduleId: z.string(), PayRunId: z.string() }),
    header: z.object({
      authorization: z.string().default('Auto'),
      'api-version': z.string().default('default'),
    }),
    response: LinkCollectionSchema,
  })

export const deleteEmployerEmployerIdPaySchedulePayScheduleIdPayRunPayRunIdEmployeeEmployeeIdHandler =
  defineHandler({
    param: z.object({
      EmployerId: z.string(),
      PayScheduleId: z.string(),
      PayRunId: z.string(),
      EmployeeId: z.string(),
    }),
    header: z.object({
      authorization: z.string().default('Auto'),
      'api-version': z.string().default('default'),
    }),
  })

export const getEmployerEmployerIdPaySchedulePayScheduleIdPayRunPayRunIdEmployeeEmployeeIdCommentaryHandler =
  defineHandler({
    param: z.object({
      EmployerId: z.string(),
      PayScheduleId: z.string(),
      PayRunId: z.string(),
      EmployeeId: z.string(),
    }),
    header: z.object({
      authorization: z.string().default('Auto'),
      'api-version': z.string().default('default'),
    }),
    response: CommentarySchema,
  })

export const getEmployerEmployerIdPaySchedulePayScheduleIdPayRunPayRunIdEmployeesHandler =
  defineHandler({
    param: z.object({ EmployerId: z.string(), PayScheduleId: z.string(), PayRunId: z.string() }),
    header: z.object({
      authorization: z.string().default('Auto'),
      'api-version': z.string().default('default'),
    }),
    response: LinkCollectionSchema,
  })

export const getEmployerEmployerIdPaySchedulePayScheduleIdPayRunPayRunIdJournalLinesHandler =
  defineHandler({
    param: z.object({ EmployerId: z.string(), PayScheduleId: z.string(), PayRunId: z.string() }),
    header: z.object({
      authorization: z.string().default('Auto'),
      'api-version': z.string().default('default'),
    }),
    response: LinkCollectionSchema,
  })

export const getEmployerEmployerIdPaySchedulePayScheduleIdPayRunPayRunIdPayLinesHandler =
  defineHandler({
    param: z.object({ EmployerId: z.string(), PayScheduleId: z.string(), PayRunId: z.string() }),
    header: z.object({
      authorization: z.string().default('Auto'),
      'api-version': z.string().default('default'),
    }),
    response: LinkCollectionSchema,
  })

export const getEmployerEmployerIdPaySchedulePayScheduleIdPayRunPayRunIdReportLinesHandler =
  defineHandler({
    param: z.object({ EmployerId: z.string(), PayScheduleId: z.string(), PayRunId: z.string() }),
    header: z.object({
      authorization: z.string().default('Auto'),
      'api-version': z.string().default('default'),
    }),
    response: LinkCollectionSchema,
  })

export const getEmployerEmployerIdPaySchedulePayScheduleIdPayRunPayRunIdTagTagIdHandler =
  defineHandler({
    param: z.object({
      EmployerId: z.string(),
      PayScheduleId: z.string(),
      PayRunId: z.string(),
      TagId: z.string(),
    }),
    header: z.object({
      authorization: z.string().default('Auto'),
      'api-version': z.string().default('default'),
    }),
    response: TagSchema,
  })

export const putEmployerEmployerIdPaySchedulePayScheduleIdPayRunPayRunIdTagTagIdHandler =
  defineHandler({
    param: z.object({
      EmployerId: z.string(),
      PayScheduleId: z.string(),
      PayRunId: z.string(),
      TagId: z.string(),
    }),
    header: z.object({
      authorization: z.string().default('Auto'),
      'api-version': z.string().default('default'),
    }),
    response: TagSchema,
  })

export const deleteEmployerEmployerIdPaySchedulePayScheduleIdPayRunPayRunIdTagTagIdHandler =
  defineHandler({
    param: z.object({
      EmployerId: z.string(),
      PayScheduleId: z.string(),
      PayRunId: z.string(),
      TagId: z.string(),
    }),
    header: z.object({
      authorization: z.string().default('Auto'),
      'api-version': z.string().default('default'),
    }),
  })

export const getEmployerEmployerIdPaySchedulePayScheduleIdPayRunPayRunIdTagsHandler = defineHandler(
  {
    param: z.object({ EmployerId: z.string(), PayScheduleId: z.string(), PayRunId: z.string() }),
    header: z.object({
      authorization: z.string().default('Auto'),
      'api-version': z.string().default('default'),
    }),
    response: LinkCollectionSchema,
  },
)

export const getEmployerEmployerIdPaySchedulePayScheduleIdPayRunsHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), PayScheduleId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: LinkCollectionSchema,
})

export const getEmployerEmployerIdPaySchedulePayScheduleIdPayRunsTagTagIdHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), PayScheduleId: z.string(), TagId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: LinkCollectionSchema,
})

export const getEmployerEmployerIdPaySchedulePayScheduleIdPayRunsTagsHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), PayScheduleId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: LinkCollectionSchema,
})

export const getEmployerEmployerIdPaySchedulePayScheduleIdTagTagIdHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), PayScheduleId: z.string(), TagId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: TagSchema,
})

export const putEmployerEmployerIdPaySchedulePayScheduleIdTagTagIdHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), PayScheduleId: z.string(), TagId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: TagSchema,
})

export const deleteEmployerEmployerIdPaySchedulePayScheduleIdTagTagIdHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), PayScheduleId: z.string(), TagId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
})

export const getEmployerEmployerIdPaySchedulePayScheduleIdTagsHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), PayScheduleId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: LinkCollectionSchema,
})

export const getEmployerEmployerIdPaySchedulesHandler = defineHandler({
  param: z.object({ EmployerId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: LinkCollectionSchema,
})

export const postEmployerEmployerIdPaySchedulesHandler = defineHandler({
  param: z.object({ EmployerId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  json: PayScheduleSchema,
  response: LinkSchema,
})

export const getEmployerEmployerIdPaySchedulesTagTagIdHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), TagId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: LinkCollectionSchema,
})

export const getEmployerEmployerIdPaySchedulesTagsHandler = defineHandler({
  param: z.object({ EmployerId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: LinkCollectionSchema,
})

export const getEmployerEmployerIdPensionPensionIdHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), PensionId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: PensionSchema,
})

export const putEmployerEmployerIdPensionPensionIdHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), PensionId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  json: PensionSchema,
  response: PensionSchema,
})

export const deleteEmployerEmployerIdPensionPensionIdHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), PensionId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
})

export const patchEmployerEmployerIdPensionPensionIdHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), PensionId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  json: PensionSchema,
  response: PensionSchema,
})

export const getEmployerEmployerIdPensionPensionIdRevisionRevisionNumberHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), PensionId: z.string(), RevisionNumber: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: PensionSchema,
})

export const deleteEmployerEmployerIdPensionPensionIdRevisionRevisionNumberHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), PensionId: z.string(), RevisionNumber: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
})

export const getEmployerEmployerIdPensionPensionIdRevisionsHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), PensionId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: LinkCollectionSchema,
})

export const getEmployerEmployerIdPensionPensionIdEffectiveDateHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), PensionId: z.string(), EffectiveDate: z.iso.date() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: PensionSchema,
})

export const deleteEmployerEmployerIdPensionPensionIdEffectiveDateHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), PensionId: z.string(), EffectiveDate: z.iso.date() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
})

export const getEmployerEmployerIdPensionsHandler = defineHandler({
  param: z.object({ EmployerId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: LinkCollectionSchema,
})

export const postEmployerEmployerIdPensionsHandler = defineHandler({
  param: z.object({ EmployerId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  json: PensionSchema,
  response: LinkSchema,
})

export const getEmployerEmployerIdPensionsEffectiveDateHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), EffectiveDate: z.iso.date() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: LinkCollectionSchema,
})

export const getEmployerEmployerIdReportLineReportLineIdHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), ReportLineId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: ReportLineSchema,
})

export const getEmployerEmployerIdReportLinesHandler = defineHandler({
  param: z.object({ EmployerId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: LinkCollectionSchema,
})

export const getEmployerEmployerIdReportingInstructionReportingInstructionIdHandler = defineHandler(
  {
    param: z.object({ EmployerId: z.string(), ReportingInstructionId: z.string() }),
    header: z.object({
      authorization: z.string().default('Auto'),
      'api-version': z.string().default('default'),
    }),
    response: ReportingInstructionSchema,
  },
)

export const putEmployerEmployerIdReportingInstructionReportingInstructionIdHandler = defineHandler(
  {
    param: z.object({ EmployerId: z.string(), ReportingInstructionId: z.string() }),
    header: z.object({
      authorization: z.string().default('Auto'),
      'api-version': z.string().default('default'),
    }),
    json: ReportingInstructionSchema,
    response: ReportingInstructionSchema,
  },
)

export const deleteEmployerEmployerIdReportingInstructionReportingInstructionIdHandler =
  defineHandler({
    param: z.object({ EmployerId: z.string(), ReportingInstructionId: z.string() }),
    header: z.object({
      authorization: z.string().default('Auto'),
      'api-version': z.string().default('default'),
    }),
  })

export const getEmployerEmployerIdReportingInstructionsHandler = defineHandler({
  param: z.object({ EmployerId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: LinkCollectionSchema,
})

export const postEmployerEmployerIdReportingInstructionsHandler = defineHandler({
  param: z.object({ EmployerId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  json: ReportingInstructionSchema,
  response: LinkSchema,
})

export const getEmployerEmployerIdRevisionRevisionNumberHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), RevisionNumber: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: EmployerSchema,
})

export const deleteEmployerEmployerIdRevisionRevisionNumberHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), RevisionNumber: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
})

export const getEmployerEmployerIdRevisionRevisionNumberSummaryHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), RevisionNumber: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: EmployerSummarySchema,
})

export const getEmployerEmployerIdRevisionsHandler = defineHandler({
  param: z.object({ EmployerId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: LinkCollectionSchema,
})

export const getEmployerEmployerIdRevisionsSummaryHandler = defineHandler({
  param: z.object({ EmployerId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: LinkCollectionSchema,
})

export const getEmployerEmployerIdRtiTransactionRtiTransactionIdHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), RtiTransactionId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: RtiTransactionBaseSchema,
})

export const deleteEmployerEmployerIdRtiTransactionRtiTransactionIdHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), RtiTransactionId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
})

export const getEmployerEmployerIdRtiTransactionRtiTransactionIdSummaryHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), RtiTransactionId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: RtiTransactionBaseSchema,
})

export const getEmployerEmployerIdRtiTransactionRtiTransactionIdTagTagIdHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), RtiTransactionId: z.string(), TagId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: TagSchema,
})

export const putEmployerEmployerIdRtiTransactionRtiTransactionIdTagTagIdHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), RtiTransactionId: z.string(), TagId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: TagSchema,
})

export const deleteEmployerEmployerIdRtiTransactionRtiTransactionIdTagTagIdHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), RtiTransactionId: z.string(), TagId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
})

export const getEmployerEmployerIdRtiTransactionRtiTransactionIdTagsHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), RtiTransactionId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: LinkCollectionSchema,
})

export const getEmployerEmployerIdRtiTransactionsHandler = defineHandler({
  param: z.object({ EmployerId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: LinkCollectionSchema,
})

export const getEmployerEmployerIdRtiTransactionsSummaryHandler = defineHandler({
  param: z.object({ EmployerId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: LinkCollectionSchema,
})

export const getEmployerEmployerIdRtiTransactionsTagTagIdHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), TagId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: LinkCollectionSchema,
})

export const getEmployerEmployerIdRtiTransactionsTagsHandler = defineHandler({
  param: z.object({ EmployerId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: LinkCollectionSchema,
})

export const getEmployerEmployerIdSecretSecretIdHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), SecretId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: EmployerSecretSchema,
})

export const putEmployerEmployerIdSecretSecretIdHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), SecretId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: EmployerSecretSchema,
})

export const deleteEmployerEmployerIdSecretSecretIdHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), SecretId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
})

export const getEmployerEmployerIdSecretsHandler = defineHandler({
  param: z.object({ EmployerId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: LinkCollectionSchema,
})

export const postEmployerEmployerIdSecretsHandler = defineHandler({
  param: z.object({ EmployerId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: LinkSchema,
})

export const getEmployerEmployerIdSubContractorSubContractorIdHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), SubContractorId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: SubContractorSchema,
})

export const putEmployerEmployerIdSubContractorSubContractorIdHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), SubContractorId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  json: SubContractorSchema,
  response: SubContractorSchema,
})

export const deleteEmployerEmployerIdSubContractorSubContractorIdHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), SubContractorId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
})

export const patchEmployerEmployerIdSubContractorSubContractorIdHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), SubContractorId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  json: SubContractorSchema,
  response: SubContractorSchema,
})

export const getEmployerEmployerIdSubContractorSubContractorIdCisInstructionCisInstructionIdHandler =
  defineHandler({
    param: z.object({
      EmployerId: z.string(),
      SubContractorId: z.string(),
      CisInstructionId: z.string(),
    }),
    header: z.object({
      authorization: z.string().default('Auto'),
      'api-version': z.string().default('default'),
    }),
    response: CisInstructionSchema,
  })

export const putEmployerEmployerIdSubContractorSubContractorIdCisInstructionCisInstructionIdHandler =
  defineHandler({
    param: z.object({
      EmployerId: z.string(),
      SubContractorId: z.string(),
      CisInstructionId: z.string(),
    }),
    header: z.object({
      authorization: z.string().default('Auto'),
      'api-version': z.string().default('default'),
    }),
    json: CisInstructionSchema,
    response: CisInstructionSchema,
  })

export const deleteEmployerEmployerIdSubContractorSubContractorIdCisInstructionCisInstructionIdHandler =
  defineHandler({
    param: z.object({
      EmployerId: z.string(),
      SubContractorId: z.string(),
      CisInstructionId: z.string(),
    }),
    header: z.object({
      authorization: z.string().default('Auto'),
      'api-version': z.string().default('default'),
    }),
  })

export const patchEmployerEmployerIdSubContractorSubContractorIdCisInstructionCisInstructionIdHandler =
  defineHandler({
    param: z.object({
      EmployerId: z.string(),
      SubContractorId: z.string(),
      CisInstructionId: z.string(),
    }),
    header: z.object({
      authorization: z.string().default('Auto'),
      'api-version': z.string().default('default'),
    }),
    response: CisInstructionSchema,
  })

export const getEmployerEmployerIdSubContractorSubContractorIdCisInstructionCisInstructionIdTagTagIdHandler =
  defineHandler({
    param: z.object({
      EmployerId: z.string(),
      SubContractorId: z.string(),
      CisInstructionId: z.string(),
      TagId: z.string(),
    }),
    header: z.object({
      authorization: z.string().default('Auto'),
      'api-version': z.string().default('default'),
    }),
    response: TagSchema,
  })

export const putEmployerEmployerIdSubContractorSubContractorIdCisInstructionCisInstructionIdTagTagIdHandler =
  defineHandler({
    param: z.object({
      EmployerId: z.string(),
      SubContractorId: z.string(),
      CisInstructionId: z.string(),
      TagId: z.string(),
    }),
    header: z.object({
      authorization: z.string().default('Auto'),
      'api-version': z.string().default('default'),
    }),
    response: TagSchema,
  })

export const deleteEmployerEmployerIdSubContractorSubContractorIdCisInstructionCisInstructionIdTagTagIdHandler =
  defineHandler({
    param: z.object({
      EmployerId: z.string(),
      SubContractorId: z.string(),
      CisInstructionId: z.string(),
      TagId: z.string(),
    }),
    header: z.object({
      authorization: z.string().default('Auto'),
      'api-version': z.string().default('default'),
    }),
  })

export const getEmployerEmployerIdSubContractorSubContractorIdCisInstructionCisInstructionIdTagsHandler =
  defineHandler({
    param: z.object({
      EmployerId: z.string(),
      SubContractorId: z.string(),
      CisInstructionId: z.string(),
    }),
    header: z.object({
      authorization: z.string().default('Auto'),
      'api-version': z.string().default('default'),
    }),
    response: LinkCollectionSchema,
  })

export const getEmployerEmployerIdSubContractorSubContractorIdCisInstructionsHandler =
  defineHandler({
    param: z.object({ EmployerId: z.string(), SubContractorId: z.string() }),
    header: z.object({
      authorization: z.string().default('Auto'),
      'api-version': z.string().default('default'),
    }),
    response: LinkCollectionSchema,
  })

export const postEmployerEmployerIdSubContractorSubContractorIdCisInstructionsHandler =
  defineHandler({
    param: z.object({ EmployerId: z.string(), SubContractorId: z.string() }),
    header: z.object({
      authorization: z.string().default('Auto'),
      'api-version': z.string().default('default'),
    }),
    json: CisInstructionSchema,
    response: LinkSchema,
  })

export const getEmployerEmployerIdSubContractorSubContractorIdCisInstructionsTagTagIdHandler =
  defineHandler({
    param: z.object({ EmployerId: z.string(), SubContractorId: z.string(), TagId: z.string() }),
    header: z.object({
      authorization: z.string().default('Auto'),
      'api-version': z.string().default('default'),
    }),
    response: LinkCollectionSchema,
  })

export const getEmployerEmployerIdSubContractorSubContractorIdCisInstructionsTagsHandler =
  defineHandler({
    param: z.object({ EmployerId: z.string(), SubContractorId: z.string() }),
    header: z.object({
      authorization: z.string().default('Auto'),
      'api-version': z.string().default('default'),
    }),
    response: LinkCollectionSchema,
  })

export const getEmployerEmployerIdSubContractorSubContractorIdCisLineCisLineIdHandler =
  defineHandler({
    param: z.object({ EmployerId: z.string(), SubContractorId: z.string(), CisLineId: z.string() }),
    header: z.object({
      authorization: z.string().default('Auto'),
      'api-version': z.string().default('default'),
    }),
    response: CisLineSchema,
  })

export const deleteEmployerEmployerIdSubContractorSubContractorIdCisLineCisLineIdHandler =
  defineHandler({
    param: z.object({ EmployerId: z.string(), SubContractorId: z.string(), CisLineId: z.string() }),
    header: z.object({
      authorization: z.string().default('Auto'),
      'api-version': z.string().default('default'),
    }),
  })

export const getEmployerEmployerIdSubContractorSubContractorIdCisLineCisLineIdTagTagIdHandler =
  defineHandler({
    param: z.object({
      EmployerId: z.string(),
      SubContractorId: z.string(),
      CisLineId: z.string(),
      TagId: z.string(),
    }),
    header: z.object({
      authorization: z.string().default('Auto'),
      'api-version': z.string().default('default'),
    }),
    response: TagSchema,
  })

export const putEmployerEmployerIdSubContractorSubContractorIdCisLineCisLineIdTagTagIdHandler =
  defineHandler({
    param: z.object({
      EmployerId: z.string(),
      SubContractorId: z.string(),
      CisLineId: z.string(),
      TagId: z.string(),
    }),
    header: z.object({
      authorization: z.string().default('Auto'),
      'api-version': z.string().default('default'),
    }),
    response: TagSchema,
  })

export const deleteEmployerEmployerIdSubContractorSubContractorIdCisLineCisLineIdTagTagIdHandler =
  defineHandler({
    param: z.object({
      EmployerId: z.string(),
      SubContractorId: z.string(),
      CisLineId: z.string(),
      TagId: z.string(),
    }),
    header: z.object({
      authorization: z.string().default('Auto'),
      'api-version': z.string().default('default'),
    }),
  })

export const getEmployerEmployerIdSubContractorSubContractorIdCisLineCisLineIdTagsHandler =
  defineHandler({
    param: z.object({ EmployerId: z.string(), SubContractorId: z.string(), CisLineId: z.string() }),
    header: z.object({
      authorization: z.string().default('Auto'),
      'api-version': z.string().default('default'),
    }),
    response: LinkCollectionSchema,
  })

export const getEmployerEmployerIdSubContractorSubContractorIdCisLinesHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), SubContractorId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: LinkCollectionSchema,
})

export const getEmployerEmployerIdSubContractorSubContractorIdCisLinesTagTagIdHandler =
  defineHandler({
    param: z.object({ EmployerId: z.string(), SubContractorId: z.string(), TagId: z.string() }),
    header: z.object({
      authorization: z.string().default('Auto'),
      'api-version': z.string().default('default'),
    }),
    response: LinkCollectionSchema,
  })

export const getEmployerEmployerIdSubContractorSubContractorIdCisLinesTagsHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), SubContractorId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: LinkCollectionSchema,
})

export const getEmployerEmployerIdSubContractorSubContractorIdJournalLinesHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), SubContractorId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: LinkCollectionSchema,
})

export const getEmployerEmployerIdSubContractorSubContractorIdRevisionRevisionNumberHandler =
  defineHandler({
    param: z.object({
      EmployerId: z.string(),
      SubContractorId: z.string(),
      RevisionNumber: z.string(),
    }),
    header: z.object({
      authorization: z.string().default('Auto'),
      'api-version': z.string().default('default'),
    }),
    response: SubContractorSchema,
  })

export const deleteEmployerEmployerIdSubContractorSubContractorIdRevisionRevisionNumberHandler =
  defineHandler({
    param: z.object({
      EmployerId: z.string(),
      SubContractorId: z.string(),
      RevisionNumber: z.string(),
    }),
    header: z.object({
      authorization: z.string().default('Auto'),
      'api-version': z.string().default('default'),
    }),
  })

export const getEmployerEmployerIdSubContractorSubContractorIdRevisionsHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), SubContractorId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: LinkCollectionSchema,
})

export const getEmployerEmployerIdSubContractorSubContractorIdTagTagIdHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), SubContractorId: z.string(), TagId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: TagSchema,
})

export const putEmployerEmployerIdSubContractorSubContractorIdTagTagIdHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), SubContractorId: z.string(), TagId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: TagSchema,
})

export const deleteEmployerEmployerIdSubContractorSubContractorIdTagTagIdHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), SubContractorId: z.string(), TagId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
})

export const getEmployerEmployerIdSubContractorSubContractorIdTagTagIdEffectiveDateHandler =
  defineHandler({
    param: z.object({
      EmployerId: z.string(),
      SubContractorId: z.string(),
      TagId: z.string(),
      EffectiveDate: z.iso.date(),
    }),
    header: z.object({
      authorization: z.string().default('Auto'),
      'api-version': z.string().default('default'),
    }),
    response: TagSchema,
  })

export const getEmployerEmployerIdSubContractorSubContractorIdTagsHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), SubContractorId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: LinkCollectionSchema,
})

export const getEmployerEmployerIdSubContractorSubContractorIdTagsEffectiveDateHandler =
  defineHandler({
    param: z.object({
      EmployerId: z.string(),
      SubContractorId: z.string(),
      EffectiveDate: z.iso.date(),
    }),
    header: z.object({
      authorization: z.string().default('Auto'),
      'api-version': z.string().default('default'),
    }),
    response: LinkCollectionSchema,
  })

export const getEmployerEmployerIdSubContractorSubContractorIdEffectiveDateHandler = defineHandler({
  param: z.object({
    EmployerId: z.string(),
    SubContractorId: z.string(),
    EffectiveDate: z.iso.date(),
  }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: SubContractorSchema,
})

export const deleteEmployerEmployerIdSubContractorSubContractorIdEffectiveDateHandler =
  defineHandler({
    param: z.object({
      EmployerId: z.string(),
      SubContractorId: z.string(),
      EffectiveDate: z.iso.date(),
    }),
    header: z.object({
      authorization: z.string().default('Auto'),
      'api-version': z.string().default('default'),
    }),
  })

export const getEmployerEmployerIdSubContractorsHandler = defineHandler({
  param: z.object({ EmployerId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: LinkCollectionSchema,
})

export const postEmployerEmployerIdSubContractorsHandler = defineHandler({
  param: z.object({ EmployerId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  json: SubContractorSchema,
  response: LinkSchema,
})

export const getEmployerEmployerIdSubContractorsTagTagIdHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), TagId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: LinkCollectionSchema,
})

export const getEmployerEmployerIdSubContractorsTagsHandler = defineHandler({
  param: z.object({ EmployerId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: LinkCollectionSchema,
})

export const getEmployerEmployerIdSubContractorsEffectiveDateHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), EffectiveDate: z.iso.date() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: LinkCollectionSchema,
})

export const getEmployerEmployerIdSummaryHandler = defineHandler({
  param: z.object({ EmployerId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: EmployerSummarySchema,
})

export const getEmployerEmployerIdTagTagIdHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), TagId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: TagSchema,
})

export const putEmployerEmployerIdTagTagIdHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), TagId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: TagSchema,
})

export const deleteEmployerEmployerIdTagTagIdHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), TagId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
})

export const getEmployerEmployerIdTagTagIdEffectiveDateHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), TagId: z.string(), EffectiveDate: z.iso.date() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: TagSchema,
})

export const getEmployerEmployerIdTagsHandler = defineHandler({
  param: z.object({ EmployerId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: LinkCollectionSchema,
})

export const getEmployerEmployerIdTagsEffectiveDateHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), EffectiveDate: z.iso.date() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: LinkCollectionSchema,
})

export const getEmployerEmployerIdThirdPartyTransactionThirdPartyTransactionIdHandler =
  defineHandler({
    param: z.object({ EmployerId: z.string(), ThirdPartyTransactionId: z.string() }),
    header: z.object({
      authorization: z.string().default('Auto'),
      'api-version': z.string().default('default'),
    }),
    response: ThirdPartyTransactionSchema,
  })

export const deleteEmployerEmployerIdThirdPartyTransactionThirdPartyTransactionIdHandler =
  defineHandler({
    param: z.object({ EmployerId: z.string(), ThirdPartyTransactionId: z.string() }),
    header: z.object({
      authorization: z.string().default('Auto'),
      'api-version': z.string().default('default'),
    }),
  })

export const getEmployerEmployerIdThirdPartyTransactionThirdPartyTransactionIdTagTagIdHandler =
  defineHandler({
    param: z.object({
      EmployerId: z.string(),
      ThirdPartyTransactionId: z.string(),
      TagId: z.string(),
    }),
    header: z.object({
      authorization: z.string().default('Auto'),
      'api-version': z.string().default('default'),
    }),
    response: TagSchema,
  })

export const putEmployerEmployerIdThirdPartyTransactionThirdPartyTransactionIdTagTagIdHandler =
  defineHandler({
    param: z.object({
      EmployerId: z.string(),
      ThirdPartyTransactionId: z.string(),
      TagId: z.string(),
    }),
    header: z.object({
      authorization: z.string().default('Auto'),
      'api-version': z.string().default('default'),
    }),
    response: TagSchema,
  })

export const deleteEmployerEmployerIdThirdPartyTransactionThirdPartyTransactionIdTagTagIdHandler =
  defineHandler({
    param: z.object({
      EmployerId: z.string(),
      ThirdPartyTransactionId: z.string(),
      TagId: z.string(),
    }),
    header: z.object({
      authorization: z.string().default('Auto'),
      'api-version': z.string().default('default'),
    }),
  })

export const getEmployerEmployerIdThirdPartyTransactionThirdPartyTransactionIdTagsHandler =
  defineHandler({
    param: z.object({ EmployerId: z.string(), ThirdPartyTransactionId: z.string() }),
    header: z.object({
      authorization: z.string().default('Auto'),
      'api-version': z.string().default('default'),
    }),
    response: LinkCollectionSchema,
  })

export const getEmployerEmployerIdThirdPartyTransactionsHandler = defineHandler({
  param: z.object({ EmployerId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: LinkCollectionSchema,
})

export const getEmployerEmployerIdThirdPartyTransactionsTagTagIdHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), TagId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: LinkCollectionSchema,
})

export const getEmployerEmployerIdThirdPartyTransactionsTagsHandler = defineHandler({
  param: z.object({ EmployerId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: LinkCollectionSchema,
})

export const getEmployerEmployerIdEffectiveDateHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), EffectiveDate: z.iso.date() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: EmployerSchema,
})

export const deleteEmployerEmployerIdEffectiveDateHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), EffectiveDate: z.iso.date() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
})

export const getEmployerEmployerIdEffectiveDateSummaryHandler = defineHandler({
  param: z.object({ EmployerId: z.string(), EffectiveDate: z.iso.date() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: EmployerSummarySchema,
})

export const getEmployersHandler = defineHandler({
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: LinkCollectionSchema,
})

export const postEmployersHandler = defineHandler({
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  json: EmployerSchema,
  response: LinkSchema,
})

export const getEmployersSummaryHandler = defineHandler({
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: LinkCollectionSchema,
})

export const getEmployersTagTagIdHandler = defineHandler({
  param: z.object({ TagId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: LinkCollectionSchema,
})

export const getEmployersTagsHandler = defineHandler({
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: LinkCollectionSchema,
})

export const getEmployersEffectiveDateHandler = defineHandler({
  param: z.object({ EffectiveDate: z.iso.date() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: LinkCollectionSchema,
})

export const getEmployersEffectiveDateSummaryHandler = defineHandler({
  param: z.object({ EffectiveDate: z.iso.date() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: LinkCollectionSchema,
})

export const getHealthcheckHandler = defineHandler({ response: HealthCheckSchema })

export const getJobsBatchHandler = defineHandler({
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: LinkCollectionSchema,
})

export const postJobsBatchHandler = defineHandler({
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  json: BatchJobInstructionSchema,
  response: LinkSchema,
})

export const deleteJobsBatchJobIdHandler = defineHandler({
  param: z.object({ JobId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
})

export const getJobsBatchJobIdInfoHandler = defineHandler({
  param: z.object({ JobId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: JobInfoSchema,
})

export const getJobsBatchJobIdProgressHandler = defineHandler({
  param: z.object({ JobId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
})

export const getJobsBatchJobIdStatusHandler = defineHandler({
  param: z.object({ JobId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
})

export const getJobsCisHandler = defineHandler({
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: LinkCollectionSchema,
})

export const postJobsCisHandler = defineHandler({
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  json: CisJobInstructionBaseSchema,
  response: LinkSchema,
})

export const deleteJobsCisJobIdHandler = defineHandler({
  param: z.object({ JobId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
})

export const getJobsCisJobIdInfoHandler = defineHandler({
  param: z.object({ JobId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: JobInfoSchema,
})

export const getJobsCisJobIdProgressHandler = defineHandler({
  param: z.object({ JobId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
})

export const getJobsCisJobIdStatusHandler = defineHandler({
  param: z.object({ JobId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
})

export const getJobsDpsHandler = defineHandler({
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: LinkCollectionSchema,
})

export const postJobsDpsHandler = defineHandler({
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  json: DpsJobInstructionSchema,
  response: LinkSchema,
})

export const deleteJobsDpsJobIdHandler = defineHandler({
  param: z.object({ JobId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
})

export const getJobsDpsJobIdInfoHandler = defineHandler({
  param: z.object({ JobId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: JobInfoSchema,
})

export const getJobsDpsJobIdProgressHandler = defineHandler({
  param: z.object({ JobId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
})

export const getJobsDpsJobIdStatusHandler = defineHandler({
  param: z.object({ JobId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
})

export const getJobsEmployerEmployerIdHandler = defineHandler({
  param: z.object({ EmployerId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: z.file(),
})

export const getJobsPayRunsHandler = defineHandler({
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: LinkCollectionSchema,
})

export const postJobsPayRunsHandler = defineHandler({
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  json: PayRunJobInstructionSchema,
  response: LinkSchema,
})

export const deleteJobsPayRunsJobIdHandler = defineHandler({
  param: z.object({ JobId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
})

export const getJobsPayRunsJobIdInfoHandler = defineHandler({
  param: z.object({ JobId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: JobInfoSchema,
})

export const getJobsPayRunsJobIdProgressHandler = defineHandler({
  param: z.object({ JobId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
})

export const getJobsPayRunsJobIdStatusHandler = defineHandler({
  param: z.object({ JobId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
})

export const getJobsRtiHandler = defineHandler({
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: LinkCollectionSchema,
})

export const postJobsRtiHandler = defineHandler({
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  json: RtiJobInstructionSchema,
  response: LinkSchema,
})

export const deleteJobsRtiJobIdHandler = defineHandler({
  param: z.object({ JobId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
})

export const getJobsRtiJobIdInfoHandler = defineHandler({
  param: z.object({ JobId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: JobInfoSchema,
})

export const getJobsRtiJobIdProgressHandler = defineHandler({
  param: z.object({ JobId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
})

export const getJobsRtiJobIdStatusHandler = defineHandler({
  param: z.object({ JobId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
})

export const getJobsThirdPartyHandler = defineHandler({
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: LinkCollectionSchema,
})

export const postJobsThirdPartyHandler = defineHandler({
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  json: ThirdPartyJobInstructionSchema,
  response: LinkSchema,
})

export const deleteJobsThirdPartyJobIdHandler = defineHandler({
  param: z.object({ JobId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
})

export const getJobsThirdPartyJobIdInfoHandler = defineHandler({
  param: z.object({ JobId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: JobInfoSchema,
})

export const getJobsThirdPartyJobIdProgressHandler = defineHandler({
  param: z.object({ JobId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
})

export const getJobsThirdPartyJobIdStatusHandler = defineHandler({
  param: z.object({ JobId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
})

export const getJournalInstructionJournalInstructionIdHandler = defineHandler({
  param: z.object({ JournalInstructionId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: JournalInstructionSchema,
})

export const putJournalInstructionJournalInstructionIdHandler = defineHandler({
  param: z.object({ JournalInstructionId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: JournalInstructionSchema,
})

export const deleteJournalInstructionJournalInstructionIdHandler = defineHandler({
  param: z.object({ JournalInstructionId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
})

export const getJournalInstructionsHandler = defineHandler({
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: LinkCollectionSchema,
})

export const postJournalInstructionsHandler = defineHandler({
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: LinkSchema,
})

export const getPermissionPermissionIdHandler = defineHandler({
  param: z.object({ PermissionId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: PermissionSchema,
})

export const putPermissionPermissionIdHandler = defineHandler({
  param: z.object({ PermissionId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: PermissionSchema,
})

export const deletePermissionPermissionIdHandler = defineHandler({
  param: z.object({ PermissionId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
})

export const patchPermissionPermissionIdHandler = defineHandler({
  param: z.object({ PermissionId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: PermissionSchema,
})

export const getPermissionPermissionIdTagTagIdHandler = defineHandler({
  param: z.object({ PermissionId: z.string(), TagId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: TagSchema,
})

export const putPermissionPermissionIdTagTagIdHandler = defineHandler({
  param: z.object({ PermissionId: z.string(), TagId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: TagSchema,
})

export const deletePermissionPermissionIdTagTagIdHandler = defineHandler({
  param: z.object({ PermissionId: z.string(), TagId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
})

export const getPermissionPermissionIdTagsHandler = defineHandler({
  param: z.object({ PermissionId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: LinkCollectionSchema,
})

export const getPermissionsHandler = defineHandler({
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: LinkCollectionSchema,
})

export const postPermissionsHandler = defineHandler({
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: LinkSchema,
})

export const getPermissionsTagTagIdHandler = defineHandler({
  param: z.object({ TagId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: LinkCollectionSchema,
})

export const getPermissionsTagsHandler = defineHandler({
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: LinkCollectionSchema,
})

export const postQueryHandler = defineHandler({
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  json: QuerySchema,
  response: z.file(),
})

export const getReferenceDataJournalExpressionDataTableHandler = defineHandler({
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: JournalExpressionDataTableSchema,
})

export const getReportACTPAYINSRunHandler = defineHandler({
  query: z.object({
    EmployerKey: z.string(),
    EmployeeKey: z.string(),
    ActiveOn: z.iso.date().exactOptional(),
    FromDate: z.iso.date(),
    ToDate: z.iso.date().exactOptional(),
    Type: z.string().exactOptional(),
  }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: z.file(),
})

export const getReportAOELIABILITYRunHandler = defineHandler({
  query: z.object({
    EmployerKey: z.string(),
    PayScheduleKey: z.string(),
    TaxYear: z.string(),
    TaxPeriod: z.string().exactOptional(),
    TransformDefinitionKey: z.string().exactOptional(),
  }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: z.file(),
})

export const getReportDPSMSGRunHandler = defineHandler({
  query: z.object({
    EmployerKey: z.string(),
    FromDate: z.iso.date(),
    ToDate: z.iso.date().exactOptional(),
    MessageTypes: z.string().exactOptional(),
    MessageStatuses: z.string().exactOptional(),
    StartIndex: z.string().exactOptional(),
    MaxIndex: z.string().exactOptional(),
  }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: z.file(),
})

export const getReportEMPSUMRunHandler = defineHandler({
  query: z.object({ EmployerKey: z.string(), ContextDate: z.iso.date() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: z.file(),
})

export const getReportGRO2NETRunHandler = defineHandler({
  query: z.object({
    EmployerKey: z.string(),
    PayScheduleKey: z.string(),
    TaxYear: z.string(),
    TaxPeriod: z.string().exactOptional(),
    StartIndex: z.string().exactOptional(),
    MaxIndex: z.string().exactOptional(),
  }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: z.file(),
})

export const getReportHOLBALRunHandler = defineHandler({
  query: z.object({
    EmployerKey: z.string(),
    HolidayYearEnd: z.iso.date(),
    EmployeeCodes: z.string().exactOptional(),
    StartIndex: z.string().exactOptional(),
    MaxIndex: z.string().exactOptional(),
  }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: z.file(),
})

export const getReportJOURNALRunHandler = defineHandler({
  query: z.object({
    EmployerKey: z.string(),
    PayFrequency: z.string(),
    TaxYear: z.string(),
    TaxPeriod: z.string().exactOptional(),
    LedgerTarget: z.string(),
  }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: z.file(),
})

export const getReportLASTPAYDATERunHandler = defineHandler({
  query: z.object({ EmployerKey: z.string(), EmployeeKey: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: z.file(),
})

export const getReportNETPAYRunHandler = defineHandler({
  query: z.object({
    EmployerKey: z.string(),
    PayScheduleKey: z.string(),
    TaxYear: z.string(),
    TaxPeriod: z.string().exactOptional(),
    StartIndex: z.string().exactOptional(),
    MaxIndex: z.string().exactOptional(),
  }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: z.file(),
})

export const getReportNEXTPERIODRunHandler = defineHandler({
  query: z.object({ EmployerKey: z.string(), PayScheduleKey: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: z.file(),
})

export const getReportP11SUMRunHandler = defineHandler({
  query: z.object({
    EmployerKey: z.string(),
    PayScheduleKey: z.string(),
    TaxYear: z.string(),
    StartIndex: z.string().exactOptional(),
    MaxIndex: z.string().exactOptional(),
  }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: z.file(),
})

export const getReportP32RunHandler = defineHandler({
  query: z.object({ EmployerKey: z.string(), TaxYear: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: z.file(),
})

export const getReportP32SUMRunHandler = defineHandler({
  query: z.object({ EmployerKey: z.string(), TaxYear: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: z.file(),
})

export const getReportP45RunHandler = defineHandler({
  query: z.object({
    EmployerKey: z.string(),
    EmployeeKey: z.string(),
    TransformDefinitionKey: z.string().exactOptional(),
  }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: z.file(),
})

export const getReportP60RunHandler = defineHandler({
  query: z.object({
    EmployerKey: z.string(),
    TaxYear: z.string(),
    EmployeeCodes: z.string().exactOptional(),
    TransformDefinitionKey: z.string().exactOptional(),
    StartIndex: z.string().exactOptional(),
    MaxIndex: z.string().exactOptional(),
  }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: z.file(),
})

export const getReportPAPDISRunHandler = defineHandler({
  query: z.object({
    EmployerKey: z.string(),
    PayScheduleKey: z.string(),
    TaxYear: z.string(),
    PaymentDate: z.iso.date().exactOptional(),
    PensionKey: z.string(),
    MessageFunctionCode: z.string(),
    TransformDefinitionKey: z.string().exactOptional(),
  }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: z.file(),
})

export const getReportPASSRunHandler = defineHandler({
  query: z.object({
    EmployerKey: z.string(),
    PayScheduleKey: z.string(),
    TaxYear: z.string(),
    PaymentDate: z.iso.date().exactOptional(),
    PensionKey: z.string(),
    MessageFunctionCode: z.string(),
    IntermediaryId: z.string(),
    DocumentId: z.string(),
  }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: z.file(),
})

export const getReportPAYDASHBOARDRunHandler = defineHandler({
  query: z.object({
    EmployerKey: z.string(),
    PayScheduleKey: z.string(),
    TaxYear: z.string(),
    EmployeeCodes: z.string().exactOptional(),
    TransformDefinitionKey: z.string().exactOptional(),
    StartIndex: z.string().exactOptional(),
    MaxIndex: z.string().exactOptional(),
    PaymentDate: z.iso.date().exactOptional(),
    PublicationDate: z.iso.date(),
  }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: z.file(),
})

export const getReportPAYSLIP3RunHandler = defineHandler({
  query: z.object({
    EmployerKey: z.string(),
    PayScheduleKey: z.string(),
    TaxYear: z.string(),
    EmployeeCodes: z.string().exactOptional(),
    TransformDefinitionKey: z.string().exactOptional(),
    StartIndex: z.string().exactOptional(),
    MaxIndex: z.string().exactOptional(),
    PaymentDate: z.iso.date().exactOptional(),
  }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: z.file(),
})

export const getReportPENLIABILITYRunHandler = defineHandler({
  query: z.object({ EmployerKey: z.string(), TaxYear: z.string(), PensionKey: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: z.file(),
})

export const getReportReportDefinitionIdHandler = defineHandler({
  param: z.object({ ReportDefinitionId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: ReportDefinitionSchema,
})

export const putReportReportDefinitionIdHandler = defineHandler({
  param: z.object({ ReportDefinitionId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  json: ReportDefinitionSchema,
  response: ReportDefinitionSchema,
})

export const deleteReportReportDefinitionIdHandler = defineHandler({
  param: z.object({ ReportDefinitionId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
})

export const getReportReportDefinitionIdRunHandler = defineHandler({
  param: z.object({ ReportDefinitionId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: z.file(),
})

export const getReportsHandler = defineHandler({
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: LinkCollectionSchema,
})

export const postReportsHandler = defineHandler({
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  json: ReportDefinitionSchema,
  response: LinkSchema,
})

export const getSchemasHandler = defineHandler({
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: LinkCollectionSchema,
})

export const getSchemasDtoDataTypeHandler = defineHandler({
  param: z.object({ DtoDataType: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: z.file(),
})

export const getSecretSecretIdHandler = defineHandler({
  param: z.object({ SecretId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: ApplicationSecretSchema,
})

export const putSecretSecretIdHandler = defineHandler({
  param: z.object({ SecretId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: ApplicationSecretSchema,
})

export const deleteSecretSecretIdHandler = defineHandler({
  param: z.object({ SecretId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
})

export const getSecretsHandler = defineHandler({
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: LinkCollectionSchema,
})

export const postSecretsHandler = defineHandler({
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: LinkSchema,
})

export const getTemplateDtoDataTypeHandler = defineHandler({
  param: z.object({ DtoDataType: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: z.file(),
})

export const getTemplatesHandler = defineHandler({
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: LinkCollectionSchema,
})

export const getTransformTransformDefinitionIdHandler = defineHandler({
  param: z.object({ TransformDefinitionId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: TransformDefinitionSchema,
})

export const putTransformTransformDefinitionIdHandler = defineHandler({
  param: z.object({ TransformDefinitionId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  json: TransformDefinitionSchema,
  response: TransformDefinitionSchema,
})

export const deleteTransformTransformDefinitionIdHandler = defineHandler({
  param: z.object({ TransformDefinitionId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
})

export const getTransformsHandler = defineHandler({
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: LinkCollectionSchema,
})

export const postTransformsHandler = defineHandler({
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  json: TransformDefinitionSchema,
  response: LinkSchema,
})

export const getUserUserIdHandler = defineHandler({
  param: z.object({ UserId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: UserSchema,
})

export const putUserUserIdHandler = defineHandler({
  param: z.object({ UserId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: UserSchema,
})

export const deleteUserUserIdHandler = defineHandler({
  param: z.object({ UserId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
})

export const patchUserUserIdHandler = defineHandler({
  param: z.object({ UserId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: UserSchema,
})

export const getUserUserIdPermissionsHandler = defineHandler({
  param: z.object({ UserId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: LinkCollectionSchema,
})

export const getUserUserIdTagTagIdHandler = defineHandler({
  param: z.object({ UserId: z.string(), TagId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: TagSchema,
})

export const putUserUserIdTagTagIdHandler = defineHandler({
  param: z.object({ UserId: z.string(), TagId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: TagSchema,
})

export const deleteUserUserIdTagTagIdHandler = defineHandler({
  param: z.object({ UserId: z.string(), TagId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
})

export const getUserUserIdTagsHandler = defineHandler({
  param: z.object({ UserId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: LinkCollectionSchema,
})

export const getUsersHandler = defineHandler({
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: LinkCollectionSchema,
})

export const postUsersHandler = defineHandler({
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: LinkSchema,
})

export const getUsersTagTagIdHandler = defineHandler({
  param: z.object({ TagId: z.string() }),
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: LinkCollectionSchema,
})

export const getUsersTagsHandler = defineHandler({
  header: z.object({
    authorization: z.string().default('Auto'),
    'api-version': z.string().default('default'),
  }),
  response: LinkCollectionSchema,
})
