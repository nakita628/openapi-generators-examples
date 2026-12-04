import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  AppointmentSchema,
  AppointmentProfileSchema,
  AppointmentTemplateSchema,
  BillingLineItemSchema,
  BillingProfileSchema,
  CarePlanSchema,
  CareTeamMemberSchema,
  CashPaymentSchema,
  CashPaymentLogSchema,
  ClaimBillingNotesSchema,
  ClinicalNoteSchema,
  ConsentFormSchema,
  CoverageSchema,
  CustomAppointmentFieldTypeSchema,
  CustomInsurancePlanNameSchema,
  CustomPatientFieldTypeSchema,
  CustomVitalTypeSchema,
  DoctorSchema,
  DoctorFeeScheduleSchema,
  DoctorMessageSchema,
  EOBObjectSchema,
  ImplantableDeviceSchema,
  InsuranceSchema,
  InventoryCategorySchema,
  InventoryVaccineSchema,
  LabOrderSchema,
  LabOrderDocumentSchema,
  LabResultSchema,
  LabTestSchema,
  LabVendorLocationSchema,
  LineItemTransactionSchema,
  OfficeSchema,
  PatientSchema,
  PatientAllergySchema,
  PatientAmendmentSchema,
  PatientCommunicationSchema,
  PatientDrugSchema,
  PatientFlagTypeSchema,
  PatientInterventionSchema,
  PatientLabResultSetSchema,
  PatientMessageSchema,
  PatientPhysicalExamSchema,
  PatientProblemSchema,
  PatientRiskAssessmentSchema,
  PatientVaccineRecordSchema,
  PhoneCallLogSchema,
  PrescriptionMessageSchema,
  ReminderProfileSchema,
  ScannedClinicalDocumentSchema,
  SoapNoteCustomReportSchema,
  SoapNoteLineItemFieldTypeSchema,
  SoapNoteLineItemFieldValueSchema,
  TaskSchema,
  TaskCategorySchema,
  TaskNoteSchema,
  TaskStatusSchema,
  TaskTemplateSchema,
  UserProfileSchema,
  UserProfilesGroupSchema,
} from '../components'

export const apiHandler = new Hono()
  .get(
    '/api/allergies',
    describeRoute({
      description: 'Retrieve or search patient allergies',
      operationId: 'allergies_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.partial(
                    v.object({
                      data: v.pipe(v.array(PatientAllergySchema), v.description('result data')),
                      next: v.pipe(v.string(), v.description('Next Paginated page')),
                      previous: v.pipe(v.string(), v.description('Previous paginated page')),
                    }),
                  ),
                  v.description('Paginated Result'),
                ),
              ),
            },
          },
          description: 'OK',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['clinical:read', 'clinical:write'] }],
      tags: ['Clinical'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
          page_size: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: 'Number of results to return per page.' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description('Number of results to return per page.'),
          ),
          patient: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/allergies',
    describeRoute({
      description: 'Create patient allergy',
      operationId: 'allergies_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(PatientAllergySchema) } },
          description: 'Created',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['clinical:read', 'clinical:write'] }],
      tags: ['Clinical'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          patient: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/allergies/:id',
    describeRoute({
      description: 'Retrieve an existing patient allergy',
      operationId: 'allergies_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PatientAllergySchema) } },
          description: 'OK',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['clinical:read', 'clinical:write'] }],
      tags: ['Clinical'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          patient: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/allergies/:id',
    describeRoute({
      description: 'Update an existing patient allergy',
      operationId: 'allergies_update',
      responses: {
        '204': { content: {}, description: 'No Content' },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['clinical:read', 'clinical:write'] }],
      tags: ['Clinical'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          patient: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/allergies/:id',
    describeRoute({
      description: 'Update an existing patient allergy',
      operationId: 'allergies_partial_update',
      responses: {
        '204': { content: {}, description: 'No Content' },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['clinical:read', 'clinical:write'] }],
      tags: ['Clinical'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          patient: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/amendments',
    describeRoute({
      description:
        'Retrieve or search patient amendments. You can only interact with amendments created by your API application',
      operationId: 'amendments_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.partial(
                    v.object({
                      data: v.pipe(v.array(PatientAmendmentSchema), v.description('result data')),
                      next: v.pipe(v.string(), v.description('Next Paginated page')),
                      previous: v.pipe(v.string(), v.description('Previous paginated page')),
                    }),
                  ),
                  v.description('Paginated Result'),
                ),
              ),
            },
          },
          description: 'OK',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['clinical:read', 'clinical:write'] }],
      tags: ['Clinical'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
          page_size: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: 'Number of results to return per page.' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description('Number of results to return per page.'),
          ),
          appointment: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          patient: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/amendments',
    describeRoute({
      description: "Create patient amendments to a patient's clinical records",
      operationId: 'amendments_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(PatientAmendmentSchema) } },
          description: 'Created',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['clinical:read', 'clinical:write'] }],
      tags: ['Clinical'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          appointment: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          patient: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/amendments/:id',
    describeRoute({
      description:
        'Retrieve an existing patient amendment, you can only interact with amendments created by your API application',
      operationId: 'amendments_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PatientAmendmentSchema) } },
          description: 'OK',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['clinical:read', 'clinical:write'] }],
      tags: ['Clinical'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          appointment: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          patient: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/amendments/:id',
    describeRoute({
      description:
        'Update an existing patient amendment, you can only interact with amendments created by your API application',
      operationId: 'amendments_update',
      responses: {
        '204': { content: {}, description: 'No Content' },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['clinical:read', 'clinical:write'] }],
      tags: ['Clinical'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          appointment: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          patient: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/amendments/:id',
    describeRoute({
      description:
        'Delete an existing patient amendment, you can only interact with amendments created by your API application',
      operationId: 'amendments_delete',
      responses: {
        '204': { content: {}, description: 'No Content' },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['clinical:read', 'clinical:write'] }],
      tags: ['Clinical'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          appointment: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          patient: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/amendments/:id',
    describeRoute({
      description:
        'Update an existing patient amendment, you can only interact with amendments created by your API application',
      operationId: 'amendments_partial_update',
      responses: {
        '204': { content: {}, description: 'No Content' },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['clinical:read', 'clinical:write'] }],
      tags: ['Clinical'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          appointment: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          patient: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/appointment_profiles',
    describeRoute({
      description: "Retrieve or search appointment profiles for a doctor's calendar",
      operationId: 'appointment_profiles_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.partial(
                    v.object({
                      data: v.pipe(v.array(AppointmentProfileSchema), v.description('result data')),
                      next: v.pipe(v.string(), v.description('Next Paginated page')),
                      previous: v.pipe(v.string(), v.description('Previous paginated page')),
                    }),
                  ),
                  v.description('Paginated Result'),
                ),
              ),
            },
          },
          description: 'OK',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [
        { drchrono_oauth2: ['calendar:read', 'calendar:write', 'settings:read', 'settings:write'] },
      ],
      tags: ['Clinical'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
          page_size: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: 'Number of results to return per page.' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description('Number of results to return per page.'),
          ),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/appointment_profiles',
    describeRoute({
      description: "Create appointment profiles for a doctor's calendar",
      operationId: 'appointment_profiles_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(AppointmentProfileSchema) } },
          description: 'Created',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [
        { drchrono_oauth2: ['calendar:read', 'calendar:write', 'settings:read', 'settings:write'] },
      ],
      tags: ['Clinical'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/appointment_profiles/:id',
    describeRoute({
      description: 'Retrieve an existing appointment profile',
      operationId: 'appointment_profiles_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AppointmentProfileSchema) } },
          description: 'OK',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [
        { drchrono_oauth2: ['calendar:read', 'calendar:write', 'settings:read', 'settings:write'] },
      ],
      tags: ['Clinical'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/appointment_profiles/:id',
    describeRoute({
      description: 'Update an existing appointment profile',
      operationId: 'appointment_profiles_update',
      responses: {
        '204': { content: {}, description: 'No Content' },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [
        { drchrono_oauth2: ['calendar:read', 'calendar:write', 'settings:read', 'settings:write'] },
      ],
      tags: ['Clinical'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/appointment_profiles/:id',
    describeRoute({
      description: 'Delete an existing appointment profile',
      operationId: 'appointment_profiles_delete',
      responses: {
        '204': { content: {}, description: 'No Content' },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [
        { drchrono_oauth2: ['calendar:read', 'calendar:write', 'settings:read', 'settings:write'] },
      ],
      tags: ['Clinical'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/appointment_profiles/:id',
    describeRoute({
      description: 'Update an existing appointment profile',
      operationId: 'appointment_profiles_partial_update',
      responses: {
        '204': { content: {}, description: 'No Content' },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [
        { drchrono_oauth2: ['calendar:read', 'calendar:write', 'settings:read', 'settings:write'] },
      ],
      tags: ['Clinical'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/appointment_templates',
    describeRoute({
      description: "Retrieve or search appointment templates for a doctor's calendar",
      operationId: 'appointment_templates_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.partial(
                    v.object({
                      data: v.pipe(
                        v.array(AppointmentTemplateSchema),
                        v.description('result data'),
                      ),
                      next: v.pipe(v.string(), v.description('Next Paginated page')),
                      previous: v.pipe(v.string(), v.description('Previous paginated page')),
                    }),
                  ),
                  v.description('Paginated Result'),
                ),
              ),
            },
          },
          description: 'OK',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [
        { drchrono_oauth2: ['calendar:read', 'calendar:write', 'settings:read', 'settings:write'] },
      ],
      tags: ['Clinical'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
          page_size: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: 'Number of results to return per page.' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description('Number of results to return per page.'),
          ),
          profile: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          office: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/appointment_templates',
    describeRoute({
      description: "Create appointment templates for a doctor's calendar",
      operationId: 'appointment_templates_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(AppointmentTemplateSchema) } },
          description: 'Created',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [
        { drchrono_oauth2: ['calendar:read', 'calendar:write', 'settings:read', 'settings:write'] },
      ],
      tags: ['Clinical'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          profile: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          office: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/appointment_templates/:id',
    describeRoute({
      description: 'Retrieve an existing appointment template',
      operationId: 'appointment_templates_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AppointmentTemplateSchema) } },
          description: 'OK',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [
        { drchrono_oauth2: ['calendar:read', 'calendar:write', 'settings:read', 'settings:write'] },
      ],
      tags: ['Clinical'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          profile: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          office: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/appointment_templates/:id',
    describeRoute({
      description: 'Update an existing appointment template',
      operationId: 'appointment_templates_update',
      responses: {
        '204': { content: {}, description: 'No Content' },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [
        { drchrono_oauth2: ['calendar:read', 'calendar:write', 'settings:read', 'settings:write'] },
      ],
      tags: ['Clinical'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          profile: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          office: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/appointment_templates/:id',
    describeRoute({
      description: 'Delete an existing appointment template',
      operationId: 'appointment_templates_delete',
      responses: {
        '204': { content: {}, description: 'No Content' },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [
        { drchrono_oauth2: ['calendar:read', 'calendar:write', 'settings:read', 'settings:write'] },
      ],
      tags: ['Clinical'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          profile: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          office: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/appointment_templates/:id',
    describeRoute({
      description: 'Update an existing appointment template',
      operationId: 'appointment_templates_partial_update',
      responses: {
        '204': { content: {}, description: 'No Content' },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [
        { drchrono_oauth2: ['calendar:read', 'calendar:write', 'settings:read', 'settings:write'] },
      ],
      tags: ['Clinical'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          profile: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          office: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/appointments',
    describeRoute({
      description:
        'Retrieve or search appointment or breaks.\n<b>Note:</b> Either `since`, `date` or `date_range` parameter must be specified.\n            ',
      operationId: 'appointments_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.partial(
                    v.object({
                      data: v.pipe(v.array(AppointmentSchema), v.description('result data')),
                      next: v.pipe(v.string(), v.description('Next Paginated page')),
                      previous: v.pipe(v.string(), v.description('Previous paginated page')),
                    }),
                  ),
                  v.description('Paginated Result'),
                ),
              ),
            },
          },
          description: 'OK',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [
        { drchrono_oauth2: ['calendar:read', 'calendar:write', 'clinical:read', 'clinical:write'] },
      ],
      tags: ['Clinical'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
          page_size: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: 'Number of results to return per page.' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description('Number of results to return per page.'),
          ),
          status: v.pipe(v.string(), v.description('')),
          patient: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          office: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          since: v.pipe(v.string(), v.description('')),
          date_range: v.pipe(v.string(), v.description('')),
          date: v.pipe(v.string(), v.description('')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/appointments',
    describeRoute({
      description: "Create a new appointment or break on doctor's calendar",
      operationId: 'appointments_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(AppointmentSchema) } },
          description: 'Created',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '409': { content: {}, description: 'Scheduled time overlaps with an existing appointment' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [
        { drchrono_oauth2: ['calendar:read', 'calendar:write', 'clinical:read', 'clinical:write'] },
      ],
      tags: ['Clinical'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          status: v.pipe(v.string(), v.description('')),
          patient: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          office: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          since: v.pipe(v.string(), v.description('')),
          date_range: v.pipe(v.string(), v.description('')),
          date: v.pipe(v.string(), v.description('')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/appointments/:id',
    describeRoute({
      description: 'Retrieve an existing appointment or break',
      operationId: 'appointments_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AppointmentSchema) } },
          description: 'OK',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [
        { drchrono_oauth2: ['calendar:read', 'calendar:write', 'clinical:read', 'clinical:write'] },
      ],
      tags: ['Clinical'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          status: v.pipe(v.string(), v.description('')),
          patient: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          office: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          since: v.pipe(v.string(), v.description('')),
          date_range: v.pipe(v.string(), v.description('')),
          date: v.pipe(v.string(), v.description('')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/appointments/:id',
    describeRoute({
      description: 'Update an existing appointment or break',
      operationId: 'appointments_update',
      responses: {
        '204': { content: {}, description: 'No Content' },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '409': { content: {}, description: 'Scheduled time overlaps with an existing appointment' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [
        { drchrono_oauth2: ['calendar:read', 'calendar:write', 'clinical:read', 'clinical:write'] },
      ],
      tags: ['Clinical'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          status: v.pipe(v.string(), v.description('')),
          patient: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          office: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          since: v.pipe(v.string(), v.description('')),
          date_range: v.pipe(v.string(), v.description('')),
          date: v.pipe(v.string(), v.description('')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/appointments/:id',
    describeRoute({
      description: 'Delete an existing appointment or break',
      operationId: 'appointments_delete',
      responses: {
        '204': { content: {}, description: 'No Content' },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [
        { drchrono_oauth2: ['calendar:read', 'calendar:write', 'clinical:read', 'clinical:write'] },
      ],
      tags: ['Clinical'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          status: v.pipe(v.string(), v.description('')),
          patient: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          office: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          since: v.pipe(v.string(), v.description('')),
          date_range: v.pipe(v.string(), v.description('')),
          date: v.pipe(v.string(), v.description('')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/appointments/:id',
    describeRoute({
      description: 'Update an existing appointment or break',
      operationId: 'appointments_partial_update',
      responses: {
        '204': { content: {}, description: 'No Content' },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '409': { content: {}, description: 'Scheduled time overlaps with an existing appointment' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [
        { drchrono_oauth2: ['calendar:read', 'calendar:write', 'clinical:read', 'clinical:write'] },
      ],
      tags: ['Clinical'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          status: v.pipe(v.string(), v.description('')),
          patient: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          office: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          since: v.pipe(v.string(), v.description('')),
          date_range: v.pipe(v.string(), v.description('')),
          date: v.pipe(v.string(), v.description('')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/billing_profiles',
    describeRoute({
      description: 'Retrieve or search billing profiles',
      operationId: 'billing_profiles_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.partial(
                    v.object({
                      data: v.pipe(v.array(BillingProfileSchema), v.description('result data')),
                      next: v.pipe(v.string(), v.description('Next Paginated page')),
                      previous: v.pipe(v.string(), v.description('Previous paginated page')),
                    }),
                  ),
                  v.description('Paginated Result'),
                ),
              ),
            },
          },
          description: 'OK',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['billing:read', 'billing:write'] }],
      tags: ['Billing'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
          page_size: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: 'Number of results to return per page.' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description('Number of results to return per page.'),
          ),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/billing_profiles/:id',
    describeRoute({
      description: 'Retrieve an existing billing profiles',
      operationId: 'billing_profiles_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BillingProfileSchema) } },
          description: 'OK',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['billing:read', 'billing:write'] }],
      tags: ['Billing'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/care_plans',
    describeRoute({
      description: 'Retrieve or search care plans',
      operationId: 'care_plans_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.partial(
                    v.object({
                      data: v.pipe(v.array(CarePlanSchema), v.description('result data')),
                      next: v.pipe(v.string(), v.description('Next Paginated page')),
                      previous: v.pipe(v.string(), v.description('Previous paginated page')),
                    }),
                  ),
                  v.description('Paginated Result'),
                ),
              ),
            },
          },
          description: 'OK',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['clinical:read', 'clinical:write'] }],
      tags: ['Clinical'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
          page_size: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: 'Number of results to return per page.' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description('Number of results to return per page.'),
          ),
          patient: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          plan_type: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/care_plans/:id',
    describeRoute({
      description: 'Retrieve an existing care plan',
      operationId: 'care_plans_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CarePlanSchema) } },
          description: 'OK',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['clinical:read', 'clinical:write'] }],
      tags: ['Clinical'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          patient: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          plan_type: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/care_team_members',
    describeRoute({
      operationId: 'care_team_members_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.partial(
                    v.object({
                      data: v.pipe(v.array(CareTeamMemberSchema), v.description('result data')),
                      next: v.pipe(v.string(), v.description('Next Paginated page')),
                      previous: v.pipe(v.string(), v.description('Previous paginated page')),
                    }),
                  ),
                  v.description('Paginated Result'),
                ),
              ),
            },
          },
          description: 'OK',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['clinical:read', 'clinical:write'] }],
      tags: ['Clinical'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
          page_size: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: 'Number of results to return per page.' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description('Number of results to return per page.'),
          ),
          patient: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          appointment: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/care_team_members/:id',
    describeRoute({
      operationId: 'care_team_members_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CareTeamMemberSchema) } },
          description: 'OK',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['clinical:read', 'clinical:write'] }],
      tags: ['Clinical'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          patient: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          appointment: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/claim_billing_notes',
    describeRoute({
      description: 'Retrieve or search billing notes',
      operationId: 'claim_billing_notes_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.partial(
                    v.object({
                      data: v.pipe(v.array(ClaimBillingNotesSchema), v.description('result data')),
                      next: v.pipe(v.string(), v.description('Next Paginated page')),
                      previous: v.pipe(v.string(), v.description('Previous paginated page')),
                    }),
                  ),
                  v.description('Paginated Result'),
                ),
              ),
            },
          },
          description: 'OK',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['billing:read', 'billing:write'] }],
      tags: ['Clinical'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
          page_size: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: 'Number of results to return per page.' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description('Number of results to return per page.'),
          ),
          appointment: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/claim_billing_notes',
    describeRoute({
      description: 'Create a new billing note',
      operationId: 'claim_billing_notes_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(ClaimBillingNotesSchema) } },
          description: 'Created',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['billing:read', 'billing:write'] }],
      tags: ['Clinical'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          appointment: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/claim_billing_notes/:id',
    describeRoute({
      description: 'Retrieve an existing billing note',
      operationId: 'claim_billing_notes_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ClaimBillingNotesSchema) } },
          description: 'OK',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['billing:read', 'billing:write'] }],
      tags: ['Clinical'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          appointment: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/clinical_note_field_types',
    describeRoute({
      description: 'Retrieve or search clinical note field types',
      operationId: 'clinical_note_field_types_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.partial(
                    v.object({
                      data: v.pipe(
                        v.array(SoapNoteLineItemFieldTypeSchema),
                        v.description('result data'),
                      ),
                      next: v.pipe(v.string(), v.description('Next Paginated page')),
                      previous: v.pipe(v.string(), v.description('Previous paginated page')),
                    }),
                  ),
                  v.description('Paginated Result'),
                ),
              ),
            },
          },
          description: 'OK',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['clinical:read', 'clinical:write'] }],
      tags: ['Clinical'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
          page_size: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: 'Number of results to return per page.' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description('Number of results to return per page.'),
          ),
          clinical_note_template: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/clinical_note_field_types/:id',
    describeRoute({
      description: 'Retrieve an existing clinial note field type',
      operationId: 'clinical_note_field_types_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SoapNoteLineItemFieldTypeSchema) } },
          description: 'OK',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['clinical:read', 'clinical:write'] }],
      tags: ['Clinical'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          clinical_note_template: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/clinical_note_field_values',
    describeRoute({
      description: 'Retrieve or search clinical note field values',
      operationId: 'clinical_note_field_values_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.partial(
                    v.object({
                      data: v.pipe(
                        v.array(SoapNoteLineItemFieldValueSchema),
                        v.description('result data'),
                      ),
                      next: v.pipe(v.string(), v.description('Next Paginated page')),
                      previous: v.pipe(v.string(), v.description('Previous paginated page')),
                    }),
                  ),
                  v.description('Paginated Result'),
                ),
              ),
            },
          },
          description: 'OK',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['clinical:read', 'clinical:write'] }],
      tags: ['Clinical'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
          page_size: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: 'Number of results to return per page.' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description('Number of results to return per page.'),
          ),
          clinical_note_field: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          since: v.pipe(v.string(), v.description('')),
          appointment: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          clinical_note_template: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/clinical_note_field_values',
    describeRoute({
      description: 'Create clinical note field value',
      operationId: 'clinical_note_field_values_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(SoapNoteLineItemFieldValueSchema) } },
          description: 'Created',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['clinical:read', 'clinical:write'] }],
      tags: ['Clinical'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          clinical_note_field: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          since: v.pipe(v.string(), v.description('')),
          appointment: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          clinical_note_template: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/clinical_note_field_values/:id',
    describeRoute({
      description: 'Retrieve an existing clinical note field value',
      operationId: 'clinical_note_field_values_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SoapNoteLineItemFieldValueSchema) } },
          description: 'OK',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['clinical:read', 'clinical:write'] }],
      tags: ['Clinical'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          clinical_note_field: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          since: v.pipe(v.string(), v.description('')),
          appointment: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          clinical_note_template: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/clinical_note_field_values/:id',
    describeRoute({
      description: 'Update an existing clinical note field value',
      operationId: 'clinical_note_field_values_update',
      responses: {
        '204': { content: {}, description: 'No Content' },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['clinical:read', 'clinical:write'] }],
      tags: ['Clinical'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          clinical_note_field: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          since: v.pipe(v.string(), v.description('')),
          appointment: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          clinical_note_template: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/clinical_note_field_values/:id',
    describeRoute({
      description: 'Update an existing clinical note field value',
      operationId: 'clinical_note_field_values_partial_update',
      responses: {
        '204': { content: {}, description: 'No Content' },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['clinical:read', 'clinical:write'] }],
      tags: ['Clinical'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          clinical_note_field: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          since: v.pipe(v.string(), v.description('')),
          appointment: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          clinical_note_template: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/clinical_note_templates',
    describeRoute({
      description: 'Retrieve or search clinical note templates',
      operationId: 'clinical_note_templates_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.partial(
                    v.object({
                      data: v.pipe(
                        v.array(SoapNoteCustomReportSchema),
                        v.description('result data'),
                      ),
                      next: v.pipe(v.string(), v.description('Next Paginated page')),
                      previous: v.pipe(v.string(), v.description('Previous paginated page')),
                    }),
                  ),
                  v.description('Paginated Result'),
                ),
              ),
            },
          },
          description: 'OK',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['clinical:read', 'clinical:write'] }],
      tags: ['Clinical'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
          page_size: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: 'Number of results to return per page.' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description('Number of results to return per page.'),
          ),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/clinical_note_templates/:id',
    describeRoute({
      description: 'Retrieve an existing clinical note tempalte',
      operationId: 'clinical_note_templates_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SoapNoteCustomReportSchema) } },
          description: 'OK',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['clinical:read', 'clinical:write'] }],
      tags: ['Clinical'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/clinical_notes',
    describeRoute({
      operationId: 'clinical_notes_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.partial(
                    v.object({
                      data: v.pipe(v.array(ClinicalNoteSchema), v.description('result data')),
                      next: v.pipe(v.string(), v.description('Next Paginated page')),
                      previous: v.pipe(v.string(), v.description('Previous paginated page')),
                    }),
                  ),
                  v.description('Paginated Result'),
                ),
              ),
            },
          },
          description: 'OK',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['clinical:read', 'clinical:write'] }],
      tags: ['Clinical'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
          page_size: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: 'Number of results to return per page.' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description('Number of results to return per page.'),
          ),
          patient: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          office: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          since: v.pipe(v.string(), v.description('')),
          date_range: v.pipe(v.string(), v.description('')),
          date: v.pipe(v.string(), v.description('')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/clinical_notes/:id',
    describeRoute({
      operationId: 'clinical_notes_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ClinicalNoteSchema) } },
          description: 'OK',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['clinical:read', 'clinical:write'] }],
      tags: ['Clinical'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          patient: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          office: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          since: v.pipe(v.string(), v.description('')),
          date_range: v.pipe(v.string(), v.description('')),
          date: v.pipe(v.string(), v.description('')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/comm_logs',
    describeRoute({
      description: 'Retrieve or search communicatioin (phone call) logs',
      operationId: 'comm_logs_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.partial(
                    v.object({
                      data: v.pipe(v.array(PhoneCallLogSchema), v.description('result data')),
                      next: v.pipe(v.string(), v.description('Next Paginated page')),
                      previous: v.pipe(v.string(), v.description('Previous paginated page')),
                    }),
                  ),
                  v.description('Paginated Result'),
                ),
              ),
            },
          },
          description: 'OK',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['calendar:read', 'calendar:write'] }],
      tags: ['Billing'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
          page_size: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: 'Number of results to return per page.' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description('Number of results to return per page.'),
          ),
          since: v.pipe(v.string(), v.description('')),
          patient: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/comm_logs',
    describeRoute({
      description: 'Create communication (phone call) logs',
      operationId: 'comm_logs_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(PhoneCallLogSchema) } },
          description: 'Created',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['calendar:read', 'calendar:write'] }],
      tags: ['Billing'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          since: v.pipe(v.string(), v.description('')),
          patient: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/comm_logs/:id',
    describeRoute({
      description: 'Retrieve an existing communication (phone call) logs',
      operationId: 'comm_logs_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PhoneCallLogSchema) } },
          description: 'OK',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['calendar:read', 'calendar:write'] }],
      tags: ['Billing'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          since: v.pipe(v.string(), v.description('')),
          patient: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/comm_logs/:id',
    describeRoute({
      description: 'Update an existing communication (phone call) logs',
      operationId: 'comm_logs_update',
      responses: {
        '204': { content: {}, description: 'No Content' },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['calendar:read', 'calendar:write'] }],
      tags: ['Billing'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          since: v.pipe(v.string(), v.description('')),
          patient: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/comm_logs/:id',
    describeRoute({
      description: 'Update an existing communication (phone call) logs',
      operationId: 'comm_logs_partial_update',
      responses: {
        '204': { content: {}, description: 'No Content' },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['calendar:read', 'calendar:write'] }],
      tags: ['Billing'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          since: v.pipe(v.string(), v.description('')),
          patient: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/consent_forms',
    describeRoute({
      description: 'Retrieve or search patient consent forms',
      operationId: 'consent_forms_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.partial(
                    v.object({
                      data: v.pipe(v.array(ConsentFormSchema), v.description('result data')),
                      next: v.pipe(v.string(), v.description('Next Paginated page')),
                      previous: v.pipe(v.string(), v.description('Previous paginated page')),
                    }),
                  ),
                  v.description('Paginated Result'),
                ),
              ),
            },
          },
          description: 'OK',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['patients:read', 'patients:write'] }],
      tags: ['Clinical'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
          page_size: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: 'Number of results to return per page.' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description('Number of results to return per page.'),
          ),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/consent_forms',
    describeRoute({
      description: 'Create a patient consent form',
      operationId: 'consent_forms_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(ConsentFormSchema) } },
          description: 'Created',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['patients:read', 'patients:write'] }],
      tags: ['Clinical'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/consent_forms/:id',
    describeRoute({
      description: 'Retrieve an existing patient consent form',
      operationId: 'consent_forms_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ConsentFormSchema) } },
          description: 'OK',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['patients:read', 'patients:write'] }],
      tags: ['Clinical'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/consent_forms/:id',
    describeRoute({
      description: 'Update an existing patient consent form',
      operationId: 'consent_forms_update',
      responses: {
        '204': { content: {}, description: 'No Content' },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['patients:read', 'patients:write'] }],
      tags: ['Clinical'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/consent_forms/:id',
    describeRoute({
      description: 'Update an existing patient consent form',
      operationId: 'consent_forms_partial_update',
      responses: {
        '204': { content: {}, description: 'No Content' },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['patients:read', 'patients:write'] }],
      tags: ['Clinical'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/consent_forms/:id/apply_to_appointment',
    describeRoute({
      description: 'Assign (apply) a consent form to appointment',
      operationId: 'consent_forms_apply_to_appointment',
      responses: {
        '204': { content: {}, description: 'No Content' },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['patients:read', 'patients:write'] }],
      tags: ['Clinical'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/consent_forms/:id/unapply_from_appointment',
    describeRoute({
      description: 'Unassign (unapply) a consent form from appointment',
      operationId: 'consent_forms_unapply_from_appointment',
      responses: {
        '204': { content: {}, description: 'No Content' },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['patients:read', 'patients:write'] }],
      tags: ['Clinical'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/custom_appointment_fields',
    describeRoute({
      description: 'Retrieve or search custom appointment fields',
      operationId: 'custom_appointment_fields_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.partial(
                    v.object({
                      data: v.pipe(
                        v.array(CustomAppointmentFieldTypeSchema),
                        v.description('result data'),
                      ),
                      next: v.pipe(v.string(), v.description('Next Paginated page')),
                      previous: v.pipe(v.string(), v.description('Previous paginated page')),
                    }),
                  ),
                  v.description('Paginated Result'),
                ),
              ),
            },
          },
          description: 'OK',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [
        { drchrono_oauth2: ['clinical:read', 'clinical:write', 'settings:read', 'settings:write'] },
      ],
      tags: ['Clinical'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
          page_size: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: 'Number of results to return per page.' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description('Number of results to return per page.'),
          ),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/custom_appointment_fields',
    describeRoute({
      description: 'Create custom appointment fields',
      operationId: 'custom_appointment_fields_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(CustomAppointmentFieldTypeSchema) } },
          description: 'Created',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [
        { drchrono_oauth2: ['clinical:read', 'clinical:write', 'settings:read', 'settings:write'] },
      ],
      tags: ['Clinical'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/custom_appointment_fields/:id',
    describeRoute({
      description: 'Retrieve an existing custom appointment field',
      operationId: 'custom_appointment_fields_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CustomAppointmentFieldTypeSchema) } },
          description: 'OK',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [
        { drchrono_oauth2: ['clinical:read', 'clinical:write', 'settings:read', 'settings:write'] },
      ],
      tags: ['Clinical'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/custom_appointment_fields/:id',
    describeRoute({
      description: 'Update an existing custom appointment field',
      operationId: 'custom_appointment_fields_update',
      responses: {
        '204': { content: {}, description: 'No Content' },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [
        { drchrono_oauth2: ['clinical:read', 'clinical:write', 'settings:read', 'settings:write'] },
      ],
      tags: ['Clinical'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/custom_appointment_fields/:id',
    describeRoute({
      description: 'Update an existing custom appointment field',
      operationId: 'custom_appointment_fields_partial_update',
      responses: {
        '204': { content: {}, description: 'No Content' },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [
        { drchrono_oauth2: ['clinical:read', 'clinical:write', 'settings:read', 'settings:write'] },
      ],
      tags: ['Clinical'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/custom_demographics',
    describeRoute({
      description: 'Retrieve or search custom demographics fields',
      operationId: 'custom_demographics_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.partial(
                    v.object({
                      data: v.pipe(
                        v.array(CustomPatientFieldTypeSchema),
                        v.description('result data'),
                      ),
                      next: v.pipe(v.string(), v.description('Next Paginated page')),
                      previous: v.pipe(v.string(), v.description('Previous paginated page')),
                    }),
                  ),
                  v.description('Paginated Result'),
                ),
              ),
            },
          },
          description: 'OK',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [
        { drchrono_oauth2: ['patients:read', 'patients:write', 'settings:read', 'settings:write'] },
      ],
      tags: ['Clinical'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
          page_size: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: 'Number of results to return per page.' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description('Number of results to return per page.'),
          ),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/custom_demographics',
    describeRoute({
      description: 'Create custom demographics fields',
      operationId: 'custom_demographics_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(CustomPatientFieldTypeSchema) } },
          description: 'Created',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [
        { drchrono_oauth2: ['patients:read', 'patients:write', 'settings:read', 'settings:write'] },
      ],
      tags: ['Clinical'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/custom_demographics/:id',
    describeRoute({
      description: 'Retrieve an existing custom demographics field',
      operationId: 'custom_demographics_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CustomPatientFieldTypeSchema) } },
          description: 'OK',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [
        { drchrono_oauth2: ['patients:read', 'patients:write', 'settings:read', 'settings:write'] },
      ],
      tags: ['Clinical'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/custom_demographics/:id',
    describeRoute({
      description: 'Update an existing custom demographics field',
      operationId: 'custom_demographics_update',
      responses: {
        '204': { content: {}, description: 'No Content' },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [
        { drchrono_oauth2: ['patients:read', 'patients:write', 'settings:read', 'settings:write'] },
      ],
      tags: ['Clinical'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/custom_demographics/:id',
    describeRoute({
      description: 'Update an existing custom demographics field',
      operationId: 'custom_demographics_partial_update',
      responses: {
        '204': { content: {}, description: 'No Content' },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [
        { drchrono_oauth2: ['patients:read', 'patients:write', 'settings:read', 'settings:write'] },
      ],
      tags: ['Clinical'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/custom_insurance_plan_names',
    describeRoute({
      description: 'Retrieve or search custom insurance plan names',
      operationId: 'custom_insurance_plan_names_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.partial(
                    v.object({
                      data: v.pipe(
                        v.array(CustomInsurancePlanNameSchema),
                        v.description('result data'),
                      ),
                      next: v.pipe(v.string(), v.description('Next Paginated page')),
                      previous: v.pipe(v.string(), v.description('Previous paginated page')),
                    }),
                  ),
                  v.description('Paginated Result'),
                ),
              ),
            },
          },
          description: 'OK',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['settings:read', 'settings:write'] }],
      tags: ['Billing'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
          page_size: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: 'Number of results to return per page.' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description('Number of results to return per page.'),
          ),
          since: v.pipe(v.string(), v.description('')),
          user: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          name: v.pipe(v.string(), v.description('')),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/custom_insurance_plan_names/:id',
    describeRoute({
      description: 'Retrieve an existing custom insurance plan name',
      operationId: 'custom_insurance_plan_names_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CustomInsurancePlanNameSchema) } },
          description: 'OK',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['settings:read', 'settings:write'] }],
      tags: ['Billing'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          since: v.pipe(v.string(), v.description('')),
          user: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          name: v.pipe(v.string(), v.description('')),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/custom_vitals',
    describeRoute({
      description: 'Retrieve or search custom vital types',
      operationId: 'custom_vitals_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.partial(
                    v.object({
                      data: v.pipe(v.array(CustomVitalTypeSchema), v.description('result data')),
                      next: v.pipe(v.string(), v.description('Next Paginated page')),
                      previous: v.pipe(v.string(), v.description('Previous paginated page')),
                    }),
                  ),
                  v.description('Paginated Result'),
                ),
              ),
            },
          },
          description: 'OK',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [
        { drchrono_oauth2: ['clinical:read', 'clinical:write', 'settings:read', 'settings:write'] },
      ],
      tags: ['Clinical'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
          page_size: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: 'Number of results to return per page.' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description('Number of results to return per page.'),
          ),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/custom_vitals/:id',
    describeRoute({
      description: 'Retrieve an existing custom vital type',
      operationId: 'custom_vitals_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CustomVitalTypeSchema) } },
          description: 'OK',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [
        { drchrono_oauth2: ['clinical:read', 'clinical:write', 'settings:read', 'settings:write'] },
      ],
      tags: ['Clinical'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/doctors',
    describeRoute({
      description: 'Retrieve or search doctors within practice group',
      operationId: 'doctors_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.partial(
                    v.object({
                      data: v.pipe(v.array(DoctorSchema), v.description('result data')),
                      next: v.pipe(v.string(), v.description('Next Paginated page')),
                      previous: v.pipe(v.string(), v.description('Previous paginated page')),
                    }),
                  ),
                  v.description('Paginated Result'),
                ),
              ),
            },
          },
          description: 'OK',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['user:read', 'user:write'] }],
      tags: ['Administrative'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
          page_size: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: 'Number of results to return per page.' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description('Number of results to return per page.'),
          ),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/doctors/:id',
    describeRoute({
      description: 'Retrieve an existing dcotor',
      operationId: 'doctors_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DoctorSchema) } },
          description: 'OK',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['user:read', 'user:write'] }],
      tags: ['Administrative'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/documents',
    describeRoute({
      description: 'Retrieve or search documents',
      operationId: 'documents_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.partial(
                    v.object({
                      data: v.pipe(
                        v.array(ScannedClinicalDocumentSchema),
                        v.description('result data'),
                      ),
                      next: v.pipe(v.string(), v.description('Next Paginated page')),
                      previous: v.pipe(v.string(), v.description('Previous paginated page')),
                    }),
                  ),
                  v.description('Paginated Result'),
                ),
              ),
            },
          },
          description: 'OK',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['patients:read', 'patients:write'] }],
      tags: ['Clinical'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
          page_size: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: 'Number of results to return per page.' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description('Number of results to return per page.'),
          ),
          since: v.pipe(v.string(), v.description('')),
          patient: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/documents',
    describeRoute({
      description: 'Create documents',
      operationId: 'documents_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(ScannedClinicalDocumentSchema) } },
          description: 'Created',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['patients:read', 'patients:write'] }],
      tags: ['Clinical'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          since: v.pipe(v.string(), v.description('')),
          patient: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/documents/:id',
    describeRoute({
      description: 'Retrieve an existing appointment template',
      operationId: 'documents_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ScannedClinicalDocumentSchema) } },
          description: 'OK',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['patients:read', 'patients:write'] }],
      tags: ['Clinical'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          since: v.pipe(v.string(), v.description('')),
          patient: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/documents/:id',
    describeRoute({
      description: 'Update an existing appointment template',
      operationId: 'documents_update',
      responses: {
        '204': { content: {}, description: 'No Content' },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['patients:read', 'patients:write'] }],
      tags: ['Clinical'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          since: v.pipe(v.string(), v.description('')),
          patient: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/documents/:id',
    describeRoute({
      description: 'Delete an existing appointment template',
      operationId: 'documents_delete',
      responses: {
        '204': { content: {}, description: 'No Content' },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['patients:read', 'patients:write'] }],
      tags: ['Clinical'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          since: v.pipe(v.string(), v.description('')),
          patient: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/documents/:id',
    describeRoute({
      description: 'Update an existing appointment template',
      operationId: 'documents_partial_update',
      responses: {
        '204': { content: {}, description: 'No Content' },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['patients:read', 'patients:write'] }],
      tags: ['Clinical'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          since: v.pipe(v.string(), v.description('')),
          patient: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/eligibility_checks',
    describeRoute({
      description: 'Retrieve or search past eligibility checks for patient',
      operationId: 'eligibility_checks_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.partial(
                    v.object({
                      data: v.pipe(v.array(CoverageSchema), v.description('result data')),
                      next: v.pipe(v.string(), v.description('Next Paginated page')),
                      previous: v.pipe(v.string(), v.description('Previous paginated page')),
                    }),
                  ),
                  v.description('Paginated Result'),
                ),
              ),
            },
          },
          description: 'OK',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [
        { drchrono_oauth2: ['calendar:read', 'calendar:write', 'patients:read', 'patients:write'] },
      ],
      tags: ['Billing'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
          page_size: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: 'Number of results to return per page.' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description('Number of results to return per page.'),
          ),
          appointment: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          appointment_date: v.pipe(v.string(), v.description('')),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          query_date_range: v.pipe(v.string(), v.description('')),
          appointment_date_range: v.pipe(v.string(), v.description('')),
          query_date: v.pipe(v.string(), v.description('')),
          patient: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/eligibility_checks/:id',
    describeRoute({
      description: 'Retrieve an existing past eligibility check',
      operationId: 'eligibility_checks_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CoverageSchema) } },
          description: 'OK',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [
        { drchrono_oauth2: ['calendar:read', 'calendar:write', 'patients:read', 'patients:write'] },
      ],
      tags: ['Billing'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          appointment: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          appointment_date: v.pipe(v.string(), v.description('')),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          query_date_range: v.pipe(v.string(), v.description('')),
          appointment_date_range: v.pipe(v.string(), v.description('')),
          query_date: v.pipe(v.string(), v.description('')),
          patient: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/eobs',
    describeRoute({
      description: 'Retrieve or search EOB objects',
      operationId: 'eobs_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.partial(
                    v.object({
                      data: v.pipe(v.array(EOBObjectSchema), v.description('result data')),
                      next: v.pipe(v.string(), v.description('Next Paginated page')),
                      previous: v.pipe(v.string(), v.description('Previous paginated page')),
                    }),
                  ),
                  v.description('Paginated Result'),
                ),
              ),
            },
          },
          description: 'OK',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['billing:read', 'billing:write'] }],
      tags: ['Clinical'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
          page_size: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: 'Number of results to return per page.' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description('Number of results to return per page.'),
          ),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/eobs',
    describeRoute({
      description: 'Create EOB object',
      operationId: 'eobs_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(EOBObjectSchema) } },
          description: 'Created',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['billing:read', 'billing:write'] }],
      tags: ['Clinical'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/eobs/:id',
    describeRoute({
      description: 'Retrieve an existing EOB object',
      operationId: 'eobs_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EOBObjectSchema) } },
          description: 'OK',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['billing:read', 'billing:write'] }],
      tags: ['Clinical'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/fee_schedules',
    describeRoute({
      operationId: 'fee_schedules_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.partial(
                    v.object({
                      data: v.pipe(v.array(DoctorFeeScheduleSchema), v.description('result data')),
                      next: v.pipe(v.string(), v.description('Next Paginated page')),
                      previous: v.pipe(v.string(), v.description('Previous paginated page')),
                    }),
                  ),
                  v.description('Paginated Result'),
                ),
              ),
            },
          },
          description: 'OK',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['billing:read', 'billing:write'] }],
      tags: ['Clinical'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
          page_size: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: 'Number of results to return per page.' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description('Number of results to return per page.'),
          ),
          code: v.pipe(v.string(), v.description('')),
          code_type: v.pipe(v.string(), v.description('')),
          since: v.pipe(v.string(), v.description('')),
          payer_id: v.pipe(v.string(), v.description('')),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/fee_schedules/:id',
    describeRoute({
      operationId: 'fee_schedules_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DoctorFeeScheduleSchema) } },
          description: 'OK',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['billing:read', 'billing:write'] }],
      tags: ['Clinical'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          code: v.pipe(v.string(), v.description('')),
          code_type: v.pipe(v.string(), v.description('')),
          since: v.pipe(v.string(), v.description('')),
          payer_id: v.pipe(v.string(), v.description('')),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/implantable_devices',
    describeRoute({
      description: 'Retrieve or search implantable devices',
      operationId: 'implantable_devices_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.partial(
                    v.object({
                      data: v.pipe(v.array(ImplantableDeviceSchema), v.description('result data')),
                      next: v.pipe(v.string(), v.description('Next Paginated page')),
                      previous: v.pipe(v.string(), v.description('Previous paginated page')),
                    }),
                  ),
                  v.description('Paginated Result'),
                ),
              ),
            },
          },
          description: 'OK',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['clinical:read', 'clinical:write'] }],
      tags: ['Clinical'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
          page_size: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: 'Number of results to return per page.' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description('Number of results to return per page.'),
          ),
          mu_date: v.pipe(v.string(), v.description('')),
          patient: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          mu_date_range: v.pipe(v.string(), v.description('')),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/implantable_devices/:id',
    describeRoute({
      description: 'Retrieve an existing implantable device',
      operationId: 'implantable_devices_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ImplantableDeviceSchema) } },
          description: 'OK',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['clinical:read', 'clinical:write'] }],
      tags: ['Clinical'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          mu_date: v.pipe(v.string(), v.description('')),
          patient: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          mu_date_range: v.pipe(v.string(), v.description('')),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/insurances',
    describeRoute({
      operationId: 'insurances_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.partial(
                    v.object({
                      data: v.pipe(v.array(InsuranceSchema), v.description('result data')),
                      next: v.pipe(v.string(), v.description('Next Paginated page')),
                      previous: v.pipe(v.string(), v.description('Previous paginated page')),
                    }),
                  ),
                  v.description('Paginated Result'),
                ),
              ),
            },
          },
          description: 'OK',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['user:read', 'user:write'] }],
      tags: ['Clinical'],
    }),
    validator(
      'query',
      v.object({
        cursor: v.optional(v.pipe(v.string(), v.description('The pagination cursor value.'))),
        page_size: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: 'Number of results to return per page.' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description('Number of results to return per page.'),
          ),
        ),
        payer_type: v.pipe(v.string(), v.description('')),
        term: v.optional(v.pipe(v.string(), v.description(''))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/insurances/:id',
    describeRoute({
      operationId: 'insurances_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(InsuranceSchema) } },
          description: 'OK',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['user:read', 'user:write'] }],
      tags: ['Clinical'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.object({
        payer_type: v.pipe(v.string(), v.description('')),
        term: v.optional(v.pipe(v.string(), v.description(''))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/inventory_categories',
    describeRoute({
      description: 'Retrieve or search inventory categories',
      operationId: 'inventory_categories_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.partial(
                    v.object({
                      data: v.pipe(v.array(InventoryCategorySchema), v.description('result data')),
                      next: v.pipe(v.string(), v.description('Next Paginated page')),
                      previous: v.pipe(v.string(), v.description('Previous paginated page')),
                    }),
                  ),
                  v.description('Paginated Result'),
                ),
              ),
            },
          },
          description: 'OK',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['clinical:read', 'clinical:write'] }],
      tags: ['PracticeManagement'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
          page_size: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: 'Number of results to return per page.' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description('Number of results to return per page.'),
          ),
          since: v.pipe(v.string(), v.description('')),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/inventory_categories/:id',
    describeRoute({
      description: 'Retrieve an existing inventory category',
      operationId: 'inventory_categories_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(InventoryCategorySchema) } },
          description: 'OK',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['clinical:read', 'clinical:write'] }],
      tags: ['PracticeManagement'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          since: v.pipe(v.string(), v.description('')),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/inventory_vaccines',
    describeRoute({
      description: 'Retrieve or search vaccine inventories',
      operationId: 'inventory_vaccines_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.partial(
                    v.object({
                      data: v.pipe(v.array(InventoryVaccineSchema), v.description('result data')),
                      next: v.pipe(v.string(), v.description('Next Paginated page')),
                      previous: v.pipe(v.string(), v.description('Previous paginated page')),
                    }),
                  ),
                  v.description('Paginated Result'),
                ),
              ),
            },
          },
          description: 'OK',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['clinical:read', 'clinical:write'] }],
      tags: ['PracticeManagement'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
          page_size: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: 'Number of results to return per page.' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description('Number of results to return per page.'),
          ),
          status: v.pipe(v.string(), v.description('')),
          cvx_code: v.pipe(v.string(), v.description('')),
          since: v.pipe(v.string(), v.description('')),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/inventory_vaccines',
    describeRoute({
      description: 'Create vaccine inventory',
      operationId: 'inventory_vaccines_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(InventoryVaccineSchema) } },
          description: 'Created',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['clinical:read', 'clinical:write'] }],
      tags: ['PracticeManagement'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          status: v.pipe(v.string(), v.description('')),
          cvx_code: v.pipe(v.string(), v.description('')),
          since: v.pipe(v.string(), v.description('')),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/inventory_vaccines/:id',
    describeRoute({
      description: 'Retrieve an existing vaccine inventory',
      operationId: 'inventory_vaccines_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(InventoryVaccineSchema) } },
          description: 'OK',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['clinical:read', 'clinical:write'] }],
      tags: ['PracticeManagement'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          status: v.pipe(v.string(), v.description('')),
          cvx_code: v.pipe(v.string(), v.description('')),
          since: v.pipe(v.string(), v.description('')),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/lab_documents',
    describeRoute({
      description: 'Retrieve or search lab order documents',
      operationId: 'lab_documents_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.partial(
                    v.object({
                      data: v.pipe(v.array(LabOrderDocumentSchema), v.description('result data')),
                      next: v.pipe(v.string(), v.description('Next Paginated page')),
                      previous: v.pipe(v.string(), v.description('Previous paginated page')),
                    }),
                  ),
                  v.description('Paginated Result'),
                ),
              ),
            },
          },
          description: 'OK',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['labs:read', 'labs:write'] }],
      tags: ['Clinical'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
          page_size: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: 'Number of results to return per page.' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description('Number of results to return per page.'),
          ),
          since: v.pipe(v.string(), v.description('')),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/lab_documents',
    describeRoute({
      description:
        'Create lab order documents. An example lab workflow is as following:\n\n- When you get orders, submit them via `/api/lab_orders`, such that doctors can see them in drchrono.\n\n- When results come in, submit the result document PDF via `/api/lab_documents` and submit the results data via `/api/lab_results`\n\n- Update `/api/lab_orders` status\n',
      operationId: 'lab_documents_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(LabOrderDocumentSchema) } },
          description: 'Created',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['labs:read', 'labs:write'] }],
      tags: ['Clinical'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          since: v.pipe(v.string(), v.description('')),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/lab_documents/:id',
    describeRoute({
      description: 'Retrieve an existing lab order document',
      operationId: 'lab_documents_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LabOrderDocumentSchema) } },
          description: 'OK',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['labs:read', 'labs:write'] }],
      tags: ['Clinical'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          since: v.pipe(v.string(), v.description('')),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/lab_documents/:id',
    describeRoute({
      description: 'Update an existing lab order document',
      operationId: 'lab_documents_update',
      responses: {
        '204': { content: {}, description: 'No Content' },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['labs:read', 'labs:write'] }],
      tags: ['Clinical'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          since: v.pipe(v.string(), v.description('')),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/lab_documents/:id',
    describeRoute({
      description: 'Delete an existing lab order document',
      operationId: 'lab_documents_delete',
      responses: {
        '204': { content: {}, description: 'No Content' },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['labs:read', 'labs:write'] }],
      tags: ['Clinical'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          since: v.pipe(v.string(), v.description('')),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/lab_documents/:id',
    describeRoute({
      description: 'Update an existing lab order document',
      operationId: 'lab_documents_partial_update',
      responses: {
        '204': { content: {}, description: 'No Content' },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['labs:read', 'labs:write'] }],
      tags: ['Clinical'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          since: v.pipe(v.string(), v.description('')),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/lab_orders',
    describeRoute({
      description: 'Retrieve or search lab orders',
      operationId: 'lab_orders_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.partial(
                    v.object({
                      data: v.pipe(v.array(LabOrderSchema), v.description('result data')),
                      next: v.pipe(v.string(), v.description('Next Paginated page')),
                      previous: v.pipe(v.string(), v.description('Previous paginated page')),
                    }),
                  ),
                  v.description('Paginated Result'),
                ),
              ),
            },
          },
          description: 'OK',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['labs:read', 'labs:write'] }],
      tags: ['Clinical'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
          page_size: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: 'Number of results to return per page.' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description('Number of results to return per page.'),
          ),
          since: v.pipe(v.string(), v.description('')),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/lab_orders',
    describeRoute({
      description:
        'Create lab orders. An example lab workflow is as following:\n\n- When you get orders, submit them via `/api/lab_orders`, such that doctors can see them in drchrono.\n\n- When results come in, submit the result document PDF via `/api/lab_documents` and submit the results data via `/api/lab_results`\n\n- Update `/api/lab_orders` status\n',
      operationId: 'lab_orders_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(LabOrderSchema) } },
          description: 'Created',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['labs:read', 'labs:write'] }],
      tags: ['Clinical'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          since: v.pipe(v.string(), v.description('')),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/lab_orders/:id',
    describeRoute({
      description: 'Retrieve an existing lab order',
      operationId: 'lab_orders_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LabOrderSchema) } },
          description: 'OK',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['labs:read', 'labs:write'] }],
      tags: ['Clinical'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          since: v.pipe(v.string(), v.description('')),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/lab_orders/:id',
    describeRoute({
      description: 'Update an existing lab order',
      operationId: 'lab_orders_update',
      responses: {
        '204': { content: {}, description: 'No Content' },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['labs:read', 'labs:write'] }],
      tags: ['Clinical'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          since: v.pipe(v.string(), v.description('')),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/lab_orders/:id',
    describeRoute({
      description: 'Delete an existing lab order',
      operationId: 'lab_orders_delete',
      responses: {
        '204': { content: {}, description: 'No Content' },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['labs:read', 'labs:write'] }],
      tags: ['Clinical'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          since: v.pipe(v.string(), v.description('')),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/lab_orders/:id',
    describeRoute({
      description: 'Update an existing lab order',
      operationId: 'lab_orders_partial_update',
      responses: {
        '204': { content: {}, description: 'No Content' },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['labs:read', 'labs:write'] }],
      tags: ['Clinical'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          since: v.pipe(v.string(), v.description('')),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/lab_orders_summary',
    describeRoute({
      operationId: 'lab_orders_summary_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.partial(
                    v.object({
                      data: v.pipe(v.array(LabOrderSchema), v.description('result data')),
                      next: v.pipe(v.string(), v.description('Next Paginated page')),
                      previous: v.pipe(v.string(), v.description('Previous paginated page')),
                    }),
                  ),
                  v.description('Paginated Result'),
                ),
              ),
            },
          },
          description: 'OK',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['clinical:read', 'clinical:write'] }],
      tags: ['Clinical'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
          page_size: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: 'Number of results to return per page.' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description('Number of results to return per page.'),
          ),
          since: v.pipe(v.string(), v.description('')),
          patient: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/lab_orders_summary/:id',
    describeRoute({
      operationId: 'lab_orders_summary_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LabOrderSchema) } },
          description: 'OK',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['clinical:read', 'clinical:write'] }],
      tags: ['Clinical'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          since: v.pipe(v.string(), v.description('')),
          patient: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/lab_results',
    describeRoute({
      description: 'Retrieve or search lab results',
      operationId: 'lab_results_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.partial(
                    v.object({
                      data: v.pipe(v.array(LabResultSchema), v.description('result data')),
                      next: v.pipe(v.string(), v.description('Next Paginated page')),
                      previous: v.pipe(v.string(), v.description('Previous paginated page')),
                    }),
                  ),
                  v.description('Paginated Result'),
                ),
              ),
            },
          },
          description: 'OK',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['labs:read', 'labs:write'] }],
      tags: ['Clinical'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
          page_size: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: 'Number of results to return per page.' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description('Number of results to return per page.'),
          ),
          order: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/lab_results',
    describeRoute({
      description:
        'Create lab results. An example lab workflow is as following:\n\n- When you get orders, submit them via `/api/lab_orders`, such that doctors can see them in drchrono.\n\n- When results come in, submit the result document PDF via `/api/lab_documents` and submit the results data via `/api/lab_results`\n\n- Update `/api/lab_orders` status\n',
      operationId: 'lab_results_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(LabResultSchema) } },
          description: 'Created',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['labs:read', 'labs:write'] }],
      tags: ['Clinical'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          order: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/lab_results/:id',
    describeRoute({
      description: 'Retrieve an existing lab result',
      operationId: 'lab_results_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LabResultSchema) } },
          description: 'OK',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['labs:read', 'labs:write'] }],
      tags: ['Clinical'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          order: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/lab_results/:id',
    describeRoute({
      description: 'Update an existing lab result',
      operationId: 'lab_results_update',
      responses: {
        '204': { content: {}, description: 'No Content' },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['labs:read', 'labs:write'] }],
      tags: ['Clinical'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          order: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/lab_results/:id',
    describeRoute({
      description: 'Delete an existing lab result',
      operationId: 'lab_results_delete',
      responses: {
        '204': { content: {}, description: 'No Content' },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['labs:read', 'labs:write'] }],
      tags: ['Clinical'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          order: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/lab_results/:id',
    describeRoute({
      description: 'Update an existing lab result',
      operationId: 'lab_results_partial_update',
      responses: {
        '204': { content: {}, description: 'No Content' },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['labs:read', 'labs:write'] }],
      tags: ['Clinical'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          order: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/lab_tests',
    describeRoute({
      description: 'Retrieve or search lab tests',
      operationId: 'lab_tests_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.partial(
                    v.object({
                      data: v.pipe(v.array(LabTestSchema), v.description('result data')),
                      next: v.pipe(v.string(), v.description('Next Paginated page')),
                      previous: v.pipe(v.string(), v.description('Previous paginated page')),
                    }),
                  ),
                  v.description('Paginated Result'),
                ),
              ),
            },
          },
          description: 'OK',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['labs:read', 'labs:write'] }],
      tags: ['Clinical'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
          page_size: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: 'Number of results to return per page.' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description('Number of results to return per page.'),
          ),
          order: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/lab_tests',
    describeRoute({
      description:
        'Create lab tests. An example lab workflow is as following:\n\n- When you get orders, submit them via `/api/lab_orders`, such that doctors can see them in drchrono.\n\n- When results come in, submit the result document PDF via `/api/lab_documents` and submit the results data via `/api/lab_results`\n\n- Update `/api/lab_orders` status\n',
      operationId: 'lab_tests_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(LabTestSchema) } },
          description: 'Created',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['labs:read', 'labs:write'] }],
      tags: ['Clinical'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          order: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/lab_tests/:id',
    describeRoute({
      description: 'Retrieve an existing lab test',
      operationId: 'lab_tests_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LabTestSchema) } },
          description: 'OK',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['labs:read', 'labs:write'] }],
      tags: ['Clinical'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          order: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/lab_tests/:id',
    describeRoute({
      description: 'Update an existing lab test',
      operationId: 'lab_tests_update',
      responses: {
        '204': { content: {}, description: 'No Content' },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['labs:read', 'labs:write'] }],
      tags: ['Clinical'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          order: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/lab_tests/:id',
    describeRoute({
      description: 'Delete an existing lab test',
      operationId: 'lab_tests_delete',
      responses: {
        '204': { content: {}, description: 'No Content' },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['labs:read', 'labs:write'] }],
      tags: ['Clinical'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          order: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/lab_tests/:id',
    describeRoute({
      description: 'Update an existing lab test',
      operationId: 'lab_tests_partial_update',
      responses: {
        '204': { content: {}, description: 'No Content' },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['labs:read', 'labs:write'] }],
      tags: ['Clinical'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          order: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/line_items',
    describeRoute({
      description: 'Retrieve or search billing line items',
      operationId: 'line_items_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.partial(
                    v.object({
                      data: v.pipe(v.array(BillingLineItemSchema), v.description('result data')),
                      next: v.pipe(v.string(), v.description('Next Paginated page')),
                      previous: v.pipe(v.string(), v.description('Previous paginated page')),
                    }),
                  ),
                  v.description('Paginated Result'),
                ),
              ),
            },
          },
          description: 'OK',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['billing:read', 'billing:write'] }],
      tags: ['Billing'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
          page_size: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: 'Number of results to return per page.' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description('Number of results to return per page.'),
          ),
          posted_date: v.pipe(v.string(), v.description('')),
          patient: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          office: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          since: v.pipe(v.string(), v.description('')),
          appointment: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          service_date: v.pipe(v.string(), v.description('')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/line_items',
    describeRoute({
      description: 'Create billing line item for appointments',
      operationId: 'line_items_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(BillingLineItemSchema) } },
          description: 'Created',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['billing:read', 'billing:write'] }],
      tags: ['Billing'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          posted_date: v.pipe(v.string(), v.description('')),
          patient: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          office: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          since: v.pipe(v.string(), v.description('')),
          appointment: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          service_date: v.pipe(v.string(), v.description('')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/line_items/:id',
    describeRoute({
      description: 'Retrieve an existing billing line item',
      operationId: 'line_items_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BillingLineItemSchema) } },
          description: 'OK',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['billing:read', 'billing:write'] }],
      tags: ['Billing'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          posted_date: v.pipe(v.string(), v.description('')),
          patient: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          office: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          since: v.pipe(v.string(), v.description('')),
          appointment: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          service_date: v.pipe(v.string(), v.description('')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/line_items/:id',
    describeRoute({
      operationId: 'line_items_update',
      responses: {
        '204': { content: {}, description: 'No Content' },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['billing:read', 'billing:write'] }],
      tags: ['Billing'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          posted_date: v.pipe(v.string(), v.description('')),
          patient: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          office: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          since: v.pipe(v.string(), v.description('')),
          appointment: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          service_date: v.pipe(v.string(), v.description('')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/line_items/:id',
    describeRoute({
      operationId: 'line_items_delete',
      responses: {
        '204': { content: {}, description: 'No Content' },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['billing:read', 'billing:write'] }],
      tags: ['Billing'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          posted_date: v.pipe(v.string(), v.description('')),
          patient: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          office: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          since: v.pipe(v.string(), v.description('')),
          appointment: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          service_date: v.pipe(v.string(), v.description('')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/line_items/:id',
    describeRoute({
      operationId: 'line_items_partial_update',
      responses: {
        '204': { content: {}, description: 'No Content' },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['billing:read', 'billing:write'] }],
      tags: ['Billing'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          posted_date: v.pipe(v.string(), v.description('')),
          patient: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          office: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          since: v.pipe(v.string(), v.description('')),
          appointment: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          service_date: v.pipe(v.string(), v.description('')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/medications',
    describeRoute({
      description: 'Retrieve or search patient medications',
      operationId: 'medications_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.partial(
                    v.object({
                      data: v.pipe(v.array(PatientDrugSchema), v.description('result data')),
                      next: v.pipe(v.string(), v.description('Next Paginated page')),
                      previous: v.pipe(v.string(), v.description('Previous paginated page')),
                    }),
                  ),
                  v.description('Paginated Result'),
                ),
              ),
            },
          },
          description: 'OK',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['clinical:read', 'clinical:write'] }],
      tags: ['Clinical'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
          page_size: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: 'Number of results to return per page.' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description('Number of results to return per page.'),
          ),
          patient: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/medications',
    describeRoute({
      description: 'Create patient medications',
      operationId: 'medications_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(PatientDrugSchema) } },
          description: 'Created',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['clinical:read', 'clinical:write'] }],
      tags: ['Clinical'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          patient: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/medications/:id',
    describeRoute({
      description: 'Retrieve an existing patient medications',
      operationId: 'medications_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PatientDrugSchema) } },
          description: 'OK',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['clinical:read', 'clinical:write'] }],
      tags: ['Clinical'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          patient: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/medications/:id',
    describeRoute({
      description: 'Update an existing patient medications',
      operationId: 'medications_update',
      responses: {
        '204': { content: {}, description: 'No Content' },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['clinical:read', 'clinical:write'] }],
      tags: ['Clinical'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          patient: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/medications/:id',
    describeRoute({
      description: 'Update an existing patient medications',
      operationId: 'medications_partial_update',
      responses: {
        '204': { content: {}, description: 'No Content' },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['clinical:read', 'clinical:write'] }],
      tags: ['Clinical'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          patient: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/medications/:id/append_to_pharmacy_note',
    describeRoute({
      description:
        'Append a message to the "pharmacy_note" section of the prescription, in a new paragraph',
      operationId: 'medications_append_to_pharmacy_note',
      responses: {
        '204': { content: {}, description: 'No Content' },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['clinical:read', 'clinical:write'] }],
      tags: ['Clinical'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          patient: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/messages',
    describeRoute({
      description: "Retrieve or search messages in doctor's message center",
      operationId: 'messages_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.partial(
                    v.object({
                      data: v.pipe(v.array(DoctorMessageSchema), v.description('result data')),
                      next: v.pipe(v.string(), v.description('Next Paginated page')),
                      previous: v.pipe(v.string(), v.description('Previous paginated page')),
                    }),
                  ),
                  v.description('Paginated Result'),
                ),
              ),
            },
          },
          description: 'OK',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['messages:read', 'messages:write'] }],
      tags: ['PracticeManagement'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
          page_size: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: 'Number of results to return per page.' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description('Number of results to return per page.'),
          ),
          patient: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          responsible_user: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          updated_since: v.pipe(v.string(), v.description('')),
          received_since: v.pipe(v.string(), v.description('')),
          owner: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          type: v.pipe(v.string(), v.description('')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/messages',
    describeRoute({
      description: "Create messages in doctor's message center",
      operationId: 'messages_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(DoctorMessageSchema) } },
          description: 'Created',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['messages:read', 'messages:write'] }],
      tags: ['PracticeManagement'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          patient: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          responsible_user: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          updated_since: v.pipe(v.string(), v.description('')),
          received_since: v.pipe(v.string(), v.description('')),
          owner: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          type: v.pipe(v.string(), v.description('')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/messages/:id',
    describeRoute({
      description: "Retrieve an existing message in doctor's message center",
      operationId: 'messages_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DoctorMessageSchema) } },
          description: 'OK',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['messages:read', 'messages:write'] }],
      tags: ['PracticeManagement'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          patient: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          responsible_user: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          updated_since: v.pipe(v.string(), v.description('')),
          received_since: v.pipe(v.string(), v.description('')),
          owner: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          type: v.pipe(v.string(), v.description('')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/messages/:id',
    describeRoute({
      description: "Update an existing message in doctor's message center",
      operationId: 'messages_update',
      responses: {
        '204': { content: {}, description: 'No Content' },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['messages:read', 'messages:write'] }],
      tags: ['PracticeManagement'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          patient: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          responsible_user: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          updated_since: v.pipe(v.string(), v.description('')),
          received_since: v.pipe(v.string(), v.description('')),
          owner: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          type: v.pipe(v.string(), v.description('')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/messages/:id',
    describeRoute({
      description: "Delete an existing message in doctor's message center",
      operationId: 'messages_delete',
      responses: {
        '204': { content: {}, description: 'No Content' },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['messages:read', 'messages:write'] }],
      tags: ['PracticeManagement'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          patient: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          responsible_user: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          updated_since: v.pipe(v.string(), v.description('')),
          received_since: v.pipe(v.string(), v.description('')),
          owner: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          type: v.pipe(v.string(), v.description('')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/messages/:id',
    describeRoute({
      description: "Update an existing message in doctor's message center",
      operationId: 'messages_partial_update',
      responses: {
        '204': { content: {}, description: 'No Content' },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['messages:read', 'messages:write'] }],
      tags: ['PracticeManagement'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          patient: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          responsible_user: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          updated_since: v.pipe(v.string(), v.description('')),
          received_since: v.pipe(v.string(), v.description('')),
          owner: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          type: v.pipe(v.string(), v.description('')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/offices',
    describeRoute({
      description: 'Retrieve or search offices',
      operationId: 'offices_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.partial(
                    v.object({
                      data: v.pipe(v.array(OfficeSchema), v.description('result data')),
                      next: v.pipe(v.string(), v.description('Next Paginated page')),
                      previous: v.pipe(v.string(), v.description('Previous paginated page')),
                    }),
                  ),
                  v.description('Paginated Result'),
                ),
              ),
            },
          },
          description: 'OK',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['user:read', 'user:write'] }],
      tags: ['PracticeManagement'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
          page_size: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: 'Number of results to return per page.' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description('Number of results to return per page.'),
          ),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/offices/:id',
    describeRoute({
      description: 'Retrieve an existing office',
      operationId: 'offices_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(OfficeSchema) } },
          description: 'OK',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['user:read', 'user:write'] }],
      tags: ['PracticeManagement'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/offices/:id',
    describeRoute({
      description: 'Update an existing office',
      operationId: 'offices_update',
      responses: {
        '204': { content: {}, description: 'No Content' },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['user:read', 'user:write'] }],
      tags: ['PracticeManagement'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/offices/:id',
    describeRoute({
      description: 'Update an existing office',
      operationId: 'offices_partial_update',
      responses: {
        '204': { content: {}, description: 'No Content' },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['user:read', 'user:write'] }],
      tags: ['PracticeManagement'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/offices/:id/add_exam_room',
    describeRoute({
      description: 'Add an exam room to the office',
      operationId: 'offices_add_exam_room',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(OfficeSchema) } },
          description: 'Created',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['user:read', 'user:write'] }],
      tags: ['PracticeManagement'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patient_communications',
    describeRoute({
      description: 'Retrieve or search patient communications for CQM',
      operationId: 'patient_communications_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.partial(
                    v.object({
                      data: v.pipe(
                        v.array(PatientCommunicationSchema),
                        v.description('result data'),
                      ),
                      next: v.pipe(v.string(), v.description('Next Paginated page')),
                      previous: v.pipe(v.string(), v.description('Previous paginated page')),
                    }),
                  ),
                  v.description('Paginated Result'),
                ),
              ),
            },
          },
          description: 'OK',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['clinical:read', 'clinical:write'] }],
      tags: ['Clinical'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
          page_size: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: 'Number of results to return per page.' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description('Number of results to return per page.'),
          ),
          patient: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/patient_communications',
    describeRoute({
      description: 'Create patient communication for CQM',
      operationId: 'patient_communications_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(PatientCommunicationSchema) } },
          description: 'Created',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['clinical:read', 'clinical:write'] }],
      tags: ['Clinical'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          patient: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patient_communications/:id',
    describeRoute({
      description: 'Retrieve an existing patient communication for CQM',
      operationId: 'patient_communications_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PatientCommunicationSchema) } },
          description: 'OK',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['clinical:read', 'clinical:write'] }],
      tags: ['Clinical'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          patient: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/patient_communications/:id',
    describeRoute({
      description: 'Update an existing patient communication for CQM',
      operationId: 'patient_communications_update',
      responses: {
        '204': { content: {}, description: 'No Content' },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['clinical:read', 'clinical:write'] }],
      tags: ['Clinical'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          patient: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/patient_communications/:id',
    describeRoute({
      description: 'Update an existing patient communication for CQM',
      operationId: 'patient_communications_partial_update',
      responses: {
        '204': { content: {}, description: 'No Content' },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['clinical:read', 'clinical:write'] }],
      tags: ['Clinical'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          patient: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patient_flag_types',
    describeRoute({
      description: 'Retrieve or search patient flag types',
      operationId: 'patient_flag_types_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.partial(
                    v.object({
                      data: v.pipe(v.array(PatientFlagTypeSchema), v.description('result data')),
                      next: v.pipe(v.string(), v.description('Next Paginated page')),
                      previous: v.pipe(v.string(), v.description('Previous paginated page')),
                    }),
                  ),
                  v.description('Paginated Result'),
                ),
              ),
            },
          },
          description: 'OK',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [
        { drchrono_oauth2: ['patients:read', 'patients:write', 'settings:read', 'settings:write'] },
      ],
      tags: ['Clinical'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
          page_size: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: 'Number of results to return per page.' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description('Number of results to return per page.'),
          ),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/patient_flag_types',
    describeRoute({
      description: 'Create patient flag types',
      operationId: 'patient_flag_types_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(PatientFlagTypeSchema) } },
          description: 'Created',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [
        { drchrono_oauth2: ['patients:read', 'patients:write', 'settings:read', 'settings:write'] },
      ],
      tags: ['Clinical'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patient_flag_types/:id',
    describeRoute({
      description: 'Retrieve an existing patient flag type',
      operationId: 'patient_flag_types_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PatientFlagTypeSchema) } },
          description: 'OK',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [
        { drchrono_oauth2: ['patients:read', 'patients:write', 'settings:read', 'settings:write'] },
      ],
      tags: ['Clinical'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/patient_flag_types/:id',
    describeRoute({
      description: 'Update an existing patient flag type',
      operationId: 'patient_flag_types_update',
      responses: {
        '204': { content: {}, description: 'No Content' },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [
        { drchrono_oauth2: ['patients:read', 'patients:write', 'settings:read', 'settings:write'] },
      ],
      tags: ['Clinical'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/patient_flag_types/:id',
    describeRoute({
      description: 'Update an existing patient flag type',
      operationId: 'patient_flag_types_partial_update',
      responses: {
        '204': { content: {}, description: 'No Content' },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [
        { drchrono_oauth2: ['patients:read', 'patients:write', 'settings:read', 'settings:write'] },
      ],
      tags: ['Clinical'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patient_interventions',
    describeRoute({
      description: 'Retrieve or search patient interventions for CQM',
      operationId: 'patient_interventions_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.partial(
                    v.object({
                      data: v.pipe(
                        v.array(PatientInterventionSchema),
                        v.description('result data'),
                      ),
                      next: v.pipe(v.string(), v.description('Next Paginated page')),
                      previous: v.pipe(v.string(), v.description('Previous paginated page')),
                    }),
                  ),
                  v.description('Paginated Result'),
                ),
              ),
            },
          },
          description: 'OK',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['clinical:read', 'clinical:write'] }],
      tags: ['Clinical'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
          page_size: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: 'Number of results to return per page.' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description('Number of results to return per page.'),
          ),
          patient: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/patient_interventions',
    describeRoute({
      description: 'Create patient intervention for CQM',
      operationId: 'patient_interventions_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(PatientInterventionSchema) } },
          description: 'Created',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['clinical:read', 'clinical:write'] }],
      tags: ['Clinical'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          patient: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patient_interventions/:id',
    describeRoute({
      description: 'Retrieve an existing patient intervention for CQM',
      operationId: 'patient_interventions_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PatientInterventionSchema) } },
          description: 'OK',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['clinical:read', 'clinical:write'] }],
      tags: ['Clinical'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          patient: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/patient_interventions/:id',
    describeRoute({
      description: 'Update an existing patient intervention for CQM',
      operationId: 'patient_interventions_update',
      responses: {
        '204': { content: {}, description: 'No Content' },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['clinical:read', 'clinical:write'] }],
      tags: ['Clinical'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          patient: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/patient_interventions/:id',
    describeRoute({
      description: 'Update an existing patient intervention for CQM',
      operationId: 'patient_interventions_partial_update',
      responses: {
        '204': { content: {}, description: 'No Content' },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['clinical:read', 'clinical:write'] }],
      tags: ['Clinical'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          patient: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patient_lab_results',
    describeRoute({
      operationId: 'patient_lab_results_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.partial(
                    v.object({
                      data: v.pipe(
                        v.array(PatientLabResultSetSchema),
                        v.description('result data'),
                      ),
                      next: v.pipe(v.string(), v.description('Next Paginated page')),
                      previous: v.pipe(v.string(), v.description('Previous paginated page')),
                    }),
                  ),
                  v.description('Paginated Result'),
                ),
              ),
            },
          },
          description: 'OK',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [
        { drchrono_oauth2: ['labs:read', 'labs:write', 'patients:read', 'patients:write'] },
      ],
      tags: ['Clinical'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
          page_size: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: 'Number of results to return per page.' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description('Number of results to return per page.'),
          ),
          ordering_doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          since: v.pipe(v.string(), v.description('')),
          patient: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/patient_lab_results',
    describeRoute({
      operationId: 'patient_lab_results_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(PatientLabResultSetSchema) } },
          description: 'Created',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [
        { drchrono_oauth2: ['labs:read', 'labs:write', 'patients:read', 'patients:write'] },
      ],
      tags: ['Clinical'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          ordering_doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          since: v.pipe(v.string(), v.description('')),
          patient: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patient_lab_results/:id',
    describeRoute({
      operationId: 'patient_lab_results_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PatientLabResultSetSchema) } },
          description: 'OK',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [
        { drchrono_oauth2: ['labs:read', 'labs:write', 'patients:read', 'patients:write'] },
      ],
      tags: ['Clinical'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          ordering_doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          since: v.pipe(v.string(), v.description('')),
          patient: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/patient_lab_results/:id',
    describeRoute({
      operationId: 'patient_lab_results_update',
      responses: {
        '204': { content: {}, description: 'No Content' },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [
        { drchrono_oauth2: ['labs:read', 'labs:write', 'patients:read', 'patients:write'] },
      ],
      tags: ['Clinical'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          ordering_doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          since: v.pipe(v.string(), v.description('')),
          patient: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/patient_lab_results/:id',
    describeRoute({
      operationId: 'patient_lab_results_delete',
      responses: {
        '204': { content: {}, description: 'No Content' },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [
        { drchrono_oauth2: ['labs:read', 'labs:write', 'patients:read', 'patients:write'] },
      ],
      tags: ['Clinical'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          ordering_doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          since: v.pipe(v.string(), v.description('')),
          patient: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/patient_lab_results/:id',
    describeRoute({
      operationId: 'patient_lab_results_partial_update',
      responses: {
        '204': { content: {}, description: 'No Content' },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [
        { drchrono_oauth2: ['labs:read', 'labs:write', 'patients:read', 'patients:write'] },
      ],
      tags: ['Clinical'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          ordering_doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          since: v.pipe(v.string(), v.description('')),
          patient: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patient_messages',
    describeRoute({
      operationId: 'patient_messages_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.partial(
                    v.object({
                      data: v.pipe(v.array(PatientMessageSchema), v.description('result data')),
                      next: v.pipe(v.string(), v.description('Next Paginated page')),
                      previous: v.pipe(v.string(), v.description('Previous paginated page')),
                    }),
                  ),
                  v.description('Paginated Result'),
                ),
              ),
            },
          },
          description: 'OK',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [
        { drchrono_oauth2: ['patients:read', 'patients:write', 'messages:read', 'messages:write'] },
      ],
      tags: ['Clinical'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
          page_size: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: 'Number of results to return per page.' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description('Number of results to return per page.'),
          ),
          since: v.pipe(v.string(), v.description('')),
          patient: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/patient_messages',
    describeRoute({
      operationId: 'patient_messages_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(PatientMessageSchema) } },
          description: 'Created',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [
        { drchrono_oauth2: ['patients:read', 'patients:write', 'messages:read', 'messages:write'] },
      ],
      tags: ['Clinical'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          since: v.pipe(v.string(), v.description('')),
          patient: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patient_messages/:id',
    describeRoute({
      operationId: 'patient_messages_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PatientMessageSchema) } },
          description: 'OK',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [
        { drchrono_oauth2: ['patients:read', 'patients:write', 'messages:read', 'messages:write'] },
      ],
      tags: ['Clinical'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          since: v.pipe(v.string(), v.description('')),
          patient: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/patient_messages/:id',
    describeRoute({
      operationId: 'patient_messages_update',
      responses: {
        '204': { content: {}, description: 'No Content' },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [
        { drchrono_oauth2: ['patients:read', 'patients:write', 'messages:read', 'messages:write'] },
      ],
      tags: ['Clinical'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          since: v.pipe(v.string(), v.description('')),
          patient: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/patient_messages/:id',
    describeRoute({
      operationId: 'patient_messages_partial_update',
      responses: {
        '204': { content: {}, description: 'No Content' },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [
        { drchrono_oauth2: ['patients:read', 'patients:write', 'messages:read', 'messages:write'] },
      ],
      tags: ['Clinical'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          since: v.pipe(v.string(), v.description('')),
          patient: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patient_payment_log',
    describeRoute({
      description: 'Retrieve or search patient payment logs',
      operationId: 'patient_payment_log_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.partial(
                    v.object({
                      data: v.pipe(v.array(CashPaymentLogSchema), v.description('result data')),
                      next: v.pipe(v.string(), v.description('Next Paginated page')),
                      previous: v.pipe(v.string(), v.description('Previous paginated page')),
                    }),
                  ),
                  v.description('Paginated Result'),
                ),
              ),
            },
          },
          description: 'OK',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['billing:read', 'billing:write'] }],
      tags: ['Billing'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
          page_size: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: 'Number of results to return per page.' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description('Number of results to return per page.'),
          ),
          since: v.pipe(v.string(), v.description('')),
          office: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patient_payment_log/:id',
    describeRoute({
      description: 'Retrieve an existing patient payment log',
      operationId: 'patient_payment_log_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CashPaymentLogSchema) } },
          description: 'OK',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['billing:read', 'billing:write'] }],
      tags: ['Billing'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          since: v.pipe(v.string(), v.description('')),
          office: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patient_payments',
    describeRoute({
      description: 'Retrieve or search patient payments',
      operationId: 'patient_payments_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.partial(
                    v.object({
                      data: v.pipe(v.array(CashPaymentSchema), v.description('result data')),
                      next: v.pipe(v.string(), v.description('Next Paginated page')),
                      previous: v.pipe(v.string(), v.description('Previous paginated page')),
                    }),
                  ),
                  v.description('Paginated Result'),
                ),
              ),
            },
          },
          description: 'OK',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [
        { drchrono_oauth2: ['billing:patient-payment:read', 'billing:patient-payment:write'] },
      ],
      tags: ['Billing'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
          page_size: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: 'Number of results to return per page.' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description('Number of results to return per page.'),
          ),
          since: v.pipe(v.string(), v.description('')),
          patient: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/patient_payments',
    describeRoute({
      description: 'Create patient payment',
      operationId: 'patient_payments_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(CashPaymentSchema) } },
          description: 'Created',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [
        { drchrono_oauth2: ['billing:patient-payment:read', 'billing:patient-payment:write'] },
      ],
      tags: ['Billing'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          since: v.pipe(v.string(), v.description('')),
          patient: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patient_payments/:id',
    describeRoute({
      description: 'Retrieve an existing patient payment',
      operationId: 'patient_payments_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CashPaymentSchema) } },
          description: 'OK',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [
        { drchrono_oauth2: ['billing:patient-payment:read', 'billing:patient-payment:write'] },
      ],
      tags: ['Billing'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          since: v.pipe(v.string(), v.description('')),
          patient: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patient_physical_exams',
    describeRoute({
      description: 'Retrieve or search patient physical exams for CQM',
      operationId: 'patient_physical_exams_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.partial(
                    v.object({
                      data: v.pipe(
                        v.array(PatientPhysicalExamSchema),
                        v.description('result data'),
                      ),
                      next: v.pipe(v.string(), v.description('Next Paginated page')),
                      previous: v.pipe(v.string(), v.description('Previous paginated page')),
                    }),
                  ),
                  v.description('Paginated Result'),
                ),
              ),
            },
          },
          description: 'OK',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['clinical:read', 'clinical:write'] }],
      tags: ['Clinical'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
          page_size: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: 'Number of results to return per page.' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description('Number of results to return per page.'),
          ),
          patient: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/patient_physical_exams',
    describeRoute({
      description: 'Create patient physical exam for CQM',
      operationId: 'patient_physical_exams_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(PatientPhysicalExamSchema) } },
          description: 'Created',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['clinical:read', 'clinical:write'] }],
      tags: ['Clinical'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          patient: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patient_physical_exams/:id',
    describeRoute({
      description: 'Retrieve an existing patient physical exam for CQM',
      operationId: 'patient_physical_exams_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PatientPhysicalExamSchema) } },
          description: 'OK',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['clinical:read', 'clinical:write'] }],
      tags: ['Clinical'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          patient: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/patient_physical_exams/:id',
    describeRoute({
      description: 'Update an existing patient physical exam for CQM',
      operationId: 'patient_physical_exams_update',
      responses: {
        '204': { content: {}, description: 'No Content' },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['clinical:read', 'clinical:write'] }],
      tags: ['Clinical'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          patient: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/patient_physical_exams/:id',
    describeRoute({
      description: 'Update an existing patient physical exam for CQM',
      operationId: 'patient_physical_exams_partial_update',
      responses: {
        '204': { content: {}, description: 'No Content' },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['clinical:read', 'clinical:write'] }],
      tags: ['Clinical'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          patient: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patient_risk_assessments',
    describeRoute({
      operationId: 'patient_risk_assessments_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.partial(
                    v.object({
                      data: v.pipe(
                        v.array(PatientRiskAssessmentSchema),
                        v.description('result data'),
                      ),
                      next: v.pipe(v.string(), v.description('Next Paginated page')),
                      previous: v.pipe(v.string(), v.description('Previous paginated page')),
                    }),
                  ),
                  v.description('Paginated Result'),
                ),
              ),
            },
          },
          description: 'OK',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['clinical:read', 'clinical:write'] }],
      tags: ['Clinical'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
          page_size: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: 'Number of results to return per page.' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description('Number of results to return per page.'),
          ),
          patient: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/patient_risk_assessments',
    describeRoute({
      operationId: 'patient_risk_assessments_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(PatientRiskAssessmentSchema) } },
          description: 'Created',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['clinical:read', 'clinical:write'] }],
      tags: ['Clinical'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          patient: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patient_risk_assessments/:id',
    describeRoute({
      operationId: 'patient_risk_assessments_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PatientRiskAssessmentSchema) } },
          description: 'OK',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['clinical:read', 'clinical:write'] }],
      tags: ['Clinical'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          patient: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/patient_risk_assessments/:id',
    describeRoute({
      operationId: 'patient_risk_assessments_update',
      responses: {
        '204': { content: {}, description: 'No Content' },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['clinical:read', 'clinical:write'] }],
      tags: ['Clinical'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          patient: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/patient_risk_assessments/:id',
    describeRoute({
      operationId: 'patient_risk_assessments_partial_update',
      responses: {
        '204': { content: {}, description: 'No Content' },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['clinical:read', 'clinical:write'] }],
      tags: ['Clinical'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          patient: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patient_vaccine_records',
    describeRoute({
      description: 'Retrieve or search patient vaccine records',
      operationId: 'patient_vaccine_records_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.partial(
                    v.object({
                      data: v.pipe(
                        v.array(PatientVaccineRecordSchema),
                        v.description('result data'),
                      ),
                      next: v.pipe(v.string(), v.description('Next Paginated page')),
                      previous: v.pipe(v.string(), v.description('Previous paginated page')),
                    }),
                  ),
                  v.description('Paginated Result'),
                ),
              ),
            },
          },
          description: 'OK',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['clinical:read', 'clinical:write'] }],
      tags: ['Clinical'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
          page_size: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: 'Number of results to return per page.' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description('Number of results to return per page.'),
          ),
          cvx_code: v.pipe(v.string(), v.description('')),
          patient: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          since: v.pipe(v.string(), v.description('')),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/patient_vaccine_records',
    describeRoute({
      description: 'Create patient vaccine records',
      operationId: 'patient_vaccine_records_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(PatientVaccineRecordSchema) } },
          description: 'Created',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['clinical:read', 'clinical:write'] }],
      tags: ['Clinical'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          cvx_code: v.pipe(v.string(), v.description('')),
          patient: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          since: v.pipe(v.string(), v.description('')),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patient_vaccine_records/:id',
    describeRoute({
      description: 'Retrieve an existing patient vaccine records',
      operationId: 'patient_vaccine_records_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PatientVaccineRecordSchema) } },
          description: 'OK',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['clinical:read', 'clinical:write'] }],
      tags: ['Clinical'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          cvx_code: v.pipe(v.string(), v.description('')),
          patient: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          since: v.pipe(v.string(), v.description('')),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/patient_vaccine_records/:id',
    describeRoute({
      description: 'Update an existing patient vaccine records',
      operationId: 'patient_vaccine_records_update',
      responses: {
        '204': { content: {}, description: 'No Content' },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['clinical:read', 'clinical:write'] }],
      tags: ['Clinical'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          cvx_code: v.pipe(v.string(), v.description('')),
          patient: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          since: v.pipe(v.string(), v.description('')),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/patient_vaccine_records/:id',
    describeRoute({
      description: 'Update an existing patient vaccine records',
      operationId: 'patient_vaccine_records_partial_update',
      responses: {
        '204': { content: {}, description: 'No Content' },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['clinical:read', 'clinical:write'] }],
      tags: ['Clinical'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          cvx_code: v.pipe(v.string(), v.description('')),
          patient: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          since: v.pipe(v.string(), v.description('')),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patients',
    describeRoute({
      description: 'Retrieve or search patients',
      operationId: 'patients_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.partial(
                    v.object({
                      data: v.pipe(v.array(PatientSchema), v.description('result data')),
                      next: v.pipe(v.string(), v.description('Next Paginated page')),
                      previous: v.pipe(v.string(), v.description('Previous paginated page')),
                    }),
                  ),
                  v.description('Paginated Result'),
                ),
              ),
            },
          },
          description: 'OK',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['patients:read', 'patients:write'] }],
      tags: ['Clinical'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
          page_size: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: 'Number of results to return per page.' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description('Number of results to return per page.'),
          ),
          first_name: v.pipe(v.string(), v.description('')),
          last_name: v.pipe(v.string(), v.description('')),
          preferred_language: v.pipe(v.string(), v.description('')),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          gender: v.pipe(v.string(), v.description('')),
          since: v.pipe(v.string(), v.description('')),
          date_of_birth: v.pipe(v.string(), v.description('')),
          race: v.pipe(v.string(), v.description('')),
          chart_id: v.pipe(v.string(), v.description('')),
          email: v.pipe(v.string(), v.description('')),
          ethnicity: v.pipe(v.string(), v.description('')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/patients',
    describeRoute({
      description: 'Create patient',
      operationId: 'patients_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(PatientSchema) } },
          description: 'Created',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['patients:read', 'patients:write'] }],
      tags: ['Clinical'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          first_name: v.pipe(v.string(), v.description('')),
          last_name: v.pipe(v.string(), v.description('')),
          preferred_language: v.pipe(v.string(), v.description('')),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          gender: v.pipe(v.string(), v.description('')),
          since: v.pipe(v.string(), v.description('')),
          date_of_birth: v.pipe(v.string(), v.description('')),
          race: v.pipe(v.string(), v.description('')),
          chart_id: v.pipe(v.string(), v.description('')),
          email: v.pipe(v.string(), v.description('')),
          ethnicity: v.pipe(v.string(), v.description('')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patients/:id',
    describeRoute({
      description: 'Retrieve an existing patient',
      operationId: 'patients_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PatientSchema) } },
          description: 'OK',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['patients:read', 'patients:write'] }],
      tags: ['Clinical'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          first_name: v.pipe(v.string(), v.description('')),
          last_name: v.pipe(v.string(), v.description('')),
          preferred_language: v.pipe(v.string(), v.description('')),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          gender: v.pipe(v.string(), v.description('')),
          since: v.pipe(v.string(), v.description('')),
          date_of_birth: v.pipe(v.string(), v.description('')),
          race: v.pipe(v.string(), v.description('')),
          chart_id: v.pipe(v.string(), v.description('')),
          email: v.pipe(v.string(), v.description('')),
          ethnicity: v.pipe(v.string(), v.description('')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/patients/:id',
    describeRoute({
      description: 'Update an existing patient',
      operationId: 'patients_update',
      responses: {
        '204': { content: {}, description: 'No Content' },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['patients:read', 'patients:write'] }],
      tags: ['Clinical'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          first_name: v.pipe(v.string(), v.description('')),
          last_name: v.pipe(v.string(), v.description('')),
          preferred_language: v.pipe(v.string(), v.description('')),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          gender: v.pipe(v.string(), v.description('')),
          since: v.pipe(v.string(), v.description('')),
          date_of_birth: v.pipe(v.string(), v.description('')),
          race: v.pipe(v.string(), v.description('')),
          chart_id: v.pipe(v.string(), v.description('')),
          email: v.pipe(v.string(), v.description('')),
          ethnicity: v.pipe(v.string(), v.description('')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/patients/:id',
    describeRoute({
      description: 'Delete an existing patient',
      operationId: 'patients_delete',
      responses: {
        '204': { content: {}, description: 'No Content' },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['patients:read', 'patients:write'] }],
      tags: ['Clinical'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          first_name: v.pipe(v.string(), v.description('')),
          last_name: v.pipe(v.string(), v.description('')),
          preferred_language: v.pipe(v.string(), v.description('')),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          gender: v.pipe(v.string(), v.description('')),
          since: v.pipe(v.string(), v.description('')),
          date_of_birth: v.pipe(v.string(), v.description('')),
          race: v.pipe(v.string(), v.description('')),
          chart_id: v.pipe(v.string(), v.description('')),
          email: v.pipe(v.string(), v.description('')),
          ethnicity: v.pipe(v.string(), v.description('')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/patients/:id',
    describeRoute({
      description: 'Update an existing patient',
      operationId: 'patients_partial_update',
      responses: {
        '204': { content: {}, description: 'No Content' },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['patients:read', 'patients:write'] }],
      tags: ['Clinical'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          first_name: v.pipe(v.string(), v.description('')),
          last_name: v.pipe(v.string(), v.description('')),
          preferred_language: v.pipe(v.string(), v.description('')),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          gender: v.pipe(v.string(), v.description('')),
          since: v.pipe(v.string(), v.description('')),
          date_of_birth: v.pipe(v.string(), v.description('')),
          race: v.pipe(v.string(), v.description('')),
          chart_id: v.pipe(v.string(), v.description('')),
          email: v.pipe(v.string(), v.description('')),
          ethnicity: v.pipe(v.string(), v.description('')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patients/:id/ccda',
    describeRoute({
      description: 'Retrieve patient CCDA',
      operationId: 'patients_ccda',
      responses: {
        '200': {
          content: {
            'application/xml': { schema: resolver(v.pipe(v.object({}), v.description(''))) },
          },
          description: 'OK',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['patients:read', 'patients:write'] }],
      tags: ['Clinical'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          first_name: v.pipe(v.string(), v.description('')),
          last_name: v.pipe(v.string(), v.description('')),
          preferred_language: v.pipe(v.string(), v.description('')),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          gender: v.pipe(v.string(), v.description('')),
          since: v.pipe(v.string(), v.description('')),
          date_of_birth: v.pipe(v.string(), v.description('')),
          race: v.pipe(v.string(), v.description('')),
          chart_id: v.pipe(v.string(), v.description('')),
          email: v.pipe(v.string(), v.description('')),
          ethnicity: v.pipe(v.string(), v.description('')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patients/:id/onpatient_access',
    describeRoute({
      description: 'Retrieve or search existing onpatient access invites',
      operationId: 'patients_onpatient_access_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PatientSchema) } },
          description: 'OK',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['patients:read', 'patients:write'] }],
      tags: ['Clinical'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          first_name: v.pipe(v.string(), v.description('')),
          last_name: v.pipe(v.string(), v.description('')),
          preferred_language: v.pipe(v.string(), v.description('')),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          gender: v.pipe(v.string(), v.description('')),
          since: v.pipe(v.string(), v.description('')),
          date_of_birth: v.pipe(v.string(), v.description('')),
          race: v.pipe(v.string(), v.description('')),
          chart_id: v.pipe(v.string(), v.description('')),
          email: v.pipe(v.string(), v.description('')),
          ethnicity: v.pipe(v.string(), v.description('')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/patients/:id/onpatient_access',
    describeRoute({
      description: 'Send new onpatient invite to patient',
      operationId: 'patients_onpatient_access_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(PatientSchema) } },
          description: 'Created',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['patients:read', 'patients:write'] }],
      tags: ['Clinical'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          first_name: v.pipe(v.string(), v.description('')),
          last_name: v.pipe(v.string(), v.description('')),
          preferred_language: v.pipe(v.string(), v.description('')),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          gender: v.pipe(v.string(), v.description('')),
          since: v.pipe(v.string(), v.description('')),
          date_of_birth: v.pipe(v.string(), v.description('')),
          race: v.pipe(v.string(), v.description('')),
          chart_id: v.pipe(v.string(), v.description('')),
          email: v.pipe(v.string(), v.description('')),
          ethnicity: v.pipe(v.string(), v.description('')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/patients/:id/onpatient_access',
    describeRoute({
      description: 'Revoke sent onpatient invites',
      operationId: 'patients_onpatient_access_delete',
      responses: {
        '204': { content: {}, description: 'No Content' },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['patients:read', 'patients:write'] }],
      tags: ['Clinical'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          first_name: v.pipe(v.string(), v.description('')),
          last_name: v.pipe(v.string(), v.description('')),
          preferred_language: v.pipe(v.string(), v.description('')),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          gender: v.pipe(v.string(), v.description('')),
          since: v.pipe(v.string(), v.description('')),
          date_of_birth: v.pipe(v.string(), v.description('')),
          race: v.pipe(v.string(), v.description('')),
          chart_id: v.pipe(v.string(), v.description('')),
          email: v.pipe(v.string(), v.description('')),
          ethnicity: v.pipe(v.string(), v.description('')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patients/:id/qrda1',
    describeRoute({
      description: 'Retrieve patient QRDA1',
      operationId: 'patients_qrda1',
      responses: {
        '200': {
          content: {
            'application/xml': { schema: resolver(v.pipe(v.object({}), v.description(''))) },
          },
          description: 'OK',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['patients:read', 'patients:write'] }],
      tags: ['Clinical'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          first_name: v.pipe(v.string(), v.description('')),
          last_name: v.pipe(v.string(), v.description('')),
          preferred_language: v.pipe(v.string(), v.description('')),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          gender: v.pipe(v.string(), v.description('')),
          since: v.pipe(v.string(), v.description('')),
          date_of_birth: v.pipe(v.string(), v.description('')),
          race: v.pipe(v.string(), v.description('')),
          chart_id: v.pipe(v.string(), v.description('')),
          email: v.pipe(v.string(), v.description('')),
          ethnicity: v.pipe(v.string(), v.description('')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patients_summary',
    describeRoute({
      operationId: 'patients_summary_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.partial(
                    v.object({
                      data: v.pipe(v.array(PatientSchema), v.description('result data')),
                      next: v.pipe(v.string(), v.description('Next Paginated page')),
                      previous: v.pipe(v.string(), v.description('Previous paginated page')),
                    }),
                  ),
                  v.description('Paginated Result'),
                ),
              ),
            },
          },
          description: 'OK',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['patients:summary:read', 'patients:summary:write'] }],
      tags: ['Clinical'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
          page_size: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: 'Number of results to return per page.' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description('Number of results to return per page.'),
          ),
          first_name: v.pipe(v.string(), v.description('')),
          last_name: v.pipe(v.string(), v.description('')),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          gender: v.pipe(v.string(), v.description('')),
          since: v.pipe(v.string(), v.description('')),
          date_of_birth: v.pipe(v.string(), v.description('')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/patients_summary',
    describeRoute({
      operationId: 'patients_summary_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(PatientSchema) } },
          description: 'Created',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['patients:summary:read', 'patients:summary:write'] }],
      tags: ['Clinical'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          first_name: v.pipe(v.string(), v.description('')),
          last_name: v.pipe(v.string(), v.description('')),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          gender: v.pipe(v.string(), v.description('')),
          since: v.pipe(v.string(), v.description('')),
          date_of_birth: v.pipe(v.string(), v.description('')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patients_summary/:id',
    describeRoute({
      operationId: 'patients_summary_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PatientSchema) } },
          description: 'OK',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['patients:summary:read', 'patients:summary:write'] }],
      tags: ['Clinical'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          first_name: v.pipe(v.string(), v.description('')),
          last_name: v.pipe(v.string(), v.description('')),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          gender: v.pipe(v.string(), v.description('')),
          since: v.pipe(v.string(), v.description('')),
          date_of_birth: v.pipe(v.string(), v.description('')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/patients_summary/:id',
    describeRoute({
      operationId: 'patients_summary_update',
      responses: {
        '204': { content: {}, description: 'No Content' },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['patients:summary:read', 'patients:summary:write'] }],
      tags: ['Clinical'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          first_name: v.pipe(v.string(), v.description('')),
          last_name: v.pipe(v.string(), v.description('')),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          gender: v.pipe(v.string(), v.description('')),
          since: v.pipe(v.string(), v.description('')),
          date_of_birth: v.pipe(v.string(), v.description('')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/patients_summary/:id',
    describeRoute({
      operationId: 'patients_summary_delete',
      responses: {
        '204': { content: {}, description: 'No Content' },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['patients:summary:read', 'patients:summary:write'] }],
      tags: ['Clinical'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          first_name: v.pipe(v.string(), v.description('')),
          last_name: v.pipe(v.string(), v.description('')),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          gender: v.pipe(v.string(), v.description('')),
          since: v.pipe(v.string(), v.description('')),
          date_of_birth: v.pipe(v.string(), v.description('')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/patients_summary/:id',
    describeRoute({
      operationId: 'patients_summary_partial_update',
      responses: {
        '204': { content: {}, description: 'No Content' },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['patients:summary:read', 'patients:summary:write'] }],
      tags: ['Clinical'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          first_name: v.pipe(v.string(), v.description('')),
          last_name: v.pipe(v.string(), v.description('')),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          gender: v.pipe(v.string(), v.description('')),
          since: v.pipe(v.string(), v.description('')),
          date_of_birth: v.pipe(v.string(), v.description('')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/prescription_messages',
    describeRoute({
      description: 'Retrieve or search prescription messages',
      operationId: 'prescription_messages_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.partial(
                    v.object({
                      data: v.pipe(
                        v.array(PrescriptionMessageSchema),
                        v.description('result data'),
                      ),
                      next: v.pipe(v.string(), v.description('Next Paginated page')),
                      previous: v.pipe(v.string(), v.description('Previous paginated page')),
                    }),
                  ),
                  v.description('Paginated Result'),
                ),
              ),
            },
          },
          description: 'OK',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['clinical:read', 'clinical:write'] }],
      tags: ['Clinical'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
          page_size: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: 'Number of results to return per page.' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description('Number of results to return per page.'),
          ),
          parent_message: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          since: v.pipe(v.string(), v.description('')),
          patient: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/prescription_messages/:id',
    describeRoute({
      description: 'Retrieve an existing prescription message',
      operationId: 'prescription_messages_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PrescriptionMessageSchema) } },
          description: 'OK',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['clinical:read', 'clinical:write'] }],
      tags: ['Clinical'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          parent_message: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          since: v.pipe(v.string(), v.description('')),
          patient: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/problems',
    describeRoute({
      description: 'Retrieve or search patient problems',
      operationId: 'problems_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.partial(
                    v.object({
                      data: v.pipe(v.array(PatientProblemSchema), v.description('result data')),
                      next: v.pipe(v.string(), v.description('Next Paginated page')),
                      previous: v.pipe(v.string(), v.description('Previous paginated page')),
                    }),
                  ),
                  v.description('Paginated Result'),
                ),
              ),
            },
          },
          description: 'OK',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['clinical:read', 'clinical:write'] }],
      tags: ['Clinical'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
          page_size: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: 'Number of results to return per page.' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description('Number of results to return per page.'),
          ),
          patient: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/problems',
    describeRoute({
      description: 'Create patient problems',
      operationId: 'problems_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(PatientProblemSchema) } },
          description: 'Created',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['clinical:read', 'clinical:write'] }],
      tags: ['Clinical'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          patient: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/problems/:id',
    describeRoute({
      description: 'Retrieve an existing patient problems',
      operationId: 'problems_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PatientProblemSchema) } },
          description: 'OK',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['clinical:read', 'clinical:write'] }],
      tags: ['Clinical'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          patient: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/problems/:id',
    describeRoute({
      description: 'Update an existing patient problems',
      operationId: 'problems_update',
      responses: {
        '204': { content: {}, description: 'No Content' },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['clinical:read', 'clinical:write'] }],
      tags: ['Clinical'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          patient: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/problems/:id',
    describeRoute({
      description: 'Update an existing patient problems',
      operationId: 'problems_partial_update',
      responses: {
        '204': { content: {}, description: 'No Content' },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['clinical:read', 'clinical:write'] }],
      tags: ['Clinical'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          patient: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/procedures',
    describeRoute({
      operationId: 'procedures_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.partial(
                    v.object({
                      data: v.pipe(v.array(BillingLineItemSchema), v.description('result data')),
                      next: v.pipe(v.string(), v.description('Next Paginated page')),
                      previous: v.pipe(v.string(), v.description('Previous paginated page')),
                    }),
                  ),
                  v.description('Paginated Result'),
                ),
              ),
            },
          },
          description: 'OK',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['billing:read', 'billing:write'] }],
      tags: ['Billing'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
          page_size: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: 'Number of results to return per page.' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description('Number of results to return per page.'),
          ),
          mu_date: v.pipe(v.string(), v.description('')),
          patient: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          mu_date_range: v.pipe(v.string(), v.description('')),
          appointment: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          service_date: v.pipe(v.string(), v.description('')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/procedures/:id',
    describeRoute({
      operationId: 'procedures_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BillingLineItemSchema) } },
          description: 'OK',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['billing:read', 'billing:write'] }],
      tags: ['Billing'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          mu_date: v.pipe(v.string(), v.description('')),
          patient: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          mu_date_range: v.pipe(v.string(), v.description('')),
          appointment: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          service_date: v.pipe(v.string(), v.description('')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/reminder_profiles',
    describeRoute({
      description: 'Retrieve or search reminder profiles',
      operationId: 'reminder_profiles_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.partial(
                    v.object({
                      data: v.pipe(v.array(ReminderProfileSchema), v.description('result data')),
                      next: v.pipe(v.string(), v.description('Next Paginated page')),
                      previous: v.pipe(v.string(), v.description('Previous paginated page')),
                    }),
                  ),
                  v.description('Paginated Result'),
                ),
              ),
            },
          },
          description: 'OK',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['calendar:read', 'calendar:write'] }],
      tags: ['Clinical'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
          page_size: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: 'Number of results to return per page.' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description('Number of results to return per page.'),
          ),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/reminder_profiles',
    describeRoute({
      description: 'Create reminder profile',
      operationId: 'reminder_profiles_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(ReminderProfileSchema) } },
          description: 'Created',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['calendar:read', 'calendar:write'] }],
      tags: ['Clinical'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/reminder_profiles/:id',
    describeRoute({
      description: 'Retrieve an existing reminder profile',
      operationId: 'reminder_profiles_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ReminderProfileSchema) } },
          description: 'OK',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['calendar:read', 'calendar:write'] }],
      tags: ['Clinical'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/reminder_profiles/:id',
    describeRoute({
      description: 'Update an existing reminder profile',
      operationId: 'reminder_profiles_update',
      responses: {
        '204': { content: {}, description: 'No Content' },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['calendar:read', 'calendar:write'] }],
      tags: ['Clinical'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/reminder_profiles/:id',
    describeRoute({
      description: 'Delete an existing reminder profile',
      operationId: 'reminder_profiles_delete',
      responses: {
        '204': { content: {}, description: 'No Content' },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['calendar:read', 'calendar:write'] }],
      tags: ['Clinical'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/reminder_profiles/:id',
    describeRoute({
      description: 'Update an existing reminder profile',
      operationId: 'reminder_profiles_partial_update',
      responses: {
        '204': { content: {}, description: 'No Content' },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['calendar:read', 'calendar:write'] }],
      tags: ['Clinical'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/sublabs',
    describeRoute({
      description: 'Retrieve or search sub vendors',
      operationId: 'sublabs_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.partial(
                    v.object({
                      data: v.pipe(v.array(LabVendorLocationSchema), v.description('result data')),
                      next: v.pipe(v.string(), v.description('Next Paginated page')),
                      previous: v.pipe(v.string(), v.description('Previous paginated page')),
                    }),
                  ),
                  v.description('Paginated Result'),
                ),
              ),
            },
          },
          description: 'OK',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['labs:read', 'labs:write'] }],
      tags: ['Clinical'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
          page_size: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: 'Number of results to return per page.' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description('Number of results to return per page.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/sublabs',
    describeRoute({
      description:
        'Create sub-vendors\n\n- When you get orders, submit them via `/api/lab_orders`, such that doctors can see them in drchrono.\n\n- When results come in, submit the result document PDF via `/api/lab_documents` and submit the results data via `/api/lab_results`\n\n- Update `/api/lab_orders` status\n',
      operationId: 'sublabs_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(LabVendorLocationSchema) } },
          description: 'Created',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['labs:read', 'labs:write'] }],
      tags: ['Clinical'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/sublabs/:id',
    describeRoute({
      description: 'Retrieve an existing sub vendor',
      operationId: 'sublabs_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LabVendorLocationSchema) } },
          description: 'OK',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['labs:read', 'labs:write'] }],
      tags: ['Clinical'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({
              type: 'integer',
              description: 'A unique integer value identifying this lab vendor location.',
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.description('A unique integer value identifying this lab vendor location.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/sublabs/:id',
    describeRoute({
      description: 'Update an existing sub vendor',
      operationId: 'sublabs_update',
      responses: {
        '204': { content: {}, description: 'No Content' },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['labs:read', 'labs:write'] }],
      tags: ['Clinical'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({
              type: 'integer',
              description: 'A unique integer value identifying this lab vendor location.',
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.description('A unique integer value identifying this lab vendor location.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/sublabs/:id',
    describeRoute({
      description: 'Delete an existing sub vendor',
      operationId: 'sublabs_delete',
      responses: {
        '204': { content: {}, description: 'No Content' },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['labs:read', 'labs:write'] }],
      tags: ['Clinical'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({
              type: 'integer',
              description: 'A unique integer value identifying this lab vendor location.',
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.description('A unique integer value identifying this lab vendor location.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/sublabs/:id',
    describeRoute({
      description: 'Update an existing sub vendor',
      operationId: 'sublabs_partial_update',
      responses: {
        '204': { content: {}, description: 'No Content' },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['labs:read', 'labs:write'] }],
      tags: ['Clinical'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({
              type: 'integer',
              description: 'A unique integer value identifying this lab vendor location.',
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.description('A unique integer value identifying this lab vendor location.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/task_categories',
    describeRoute({
      description: 'Retrieve or search task categories',
      operationId: 'task_categories_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.partial(
                    v.object({
                      data: v.pipe(v.array(TaskCategorySchema), v.description('result data')),
                      next: v.pipe(v.string(), v.description('Next Paginated page')),
                      previous: v.pipe(v.string(), v.description('Previous paginated page')),
                    }),
                  ),
                  v.description('Paginated Result'),
                ),
              ),
            },
          },
          description: 'OK',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['tasks:read', 'tasks:write'] }],
      tags: ['PracticeManagement'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
          page_size: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: 'Number of results to return per page.' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description('Number of results to return per page.'),
          ),
          since: v.pipe(v.string(), v.description('')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/task_categories',
    describeRoute({
      description: 'Create a task category',
      operationId: 'task_categories_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(TaskCategorySchema) } },
          description: 'Created',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['tasks:read', 'tasks:write'] }],
      tags: ['PracticeManagement'],
    }),
    validator('query', v.partial(v.object({ since: v.pipe(v.string(), v.description('')) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/task_categories/:id',
    describeRoute({
      description: 'Retrieve an existing task category',
      operationId: 'task_categories_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TaskCategorySchema) } },
          description: 'OK',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['tasks:read', 'tasks:write'] }],
      tags: ['PracticeManagement'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator('query', v.partial(v.object({ since: v.pipe(v.string(), v.description('')) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/task_categories/:id',
    describeRoute({
      description: 'Update an existing task category',
      operationId: 'task_categories_update',
      responses: {
        '204': { content: {}, description: 'No Content' },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['tasks:read', 'tasks:write'] }],
      tags: ['PracticeManagement'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator('query', v.partial(v.object({ since: v.pipe(v.string(), v.description('')) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/task_categories/:id',
    describeRoute({
      description: 'Update an existing task category',
      operationId: 'task_categories_partial_update',
      responses: {
        '204': { content: {}, description: 'No Content' },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['tasks:read', 'tasks:write'] }],
      tags: ['PracticeManagement'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator('query', v.partial(v.object({ since: v.pipe(v.string(), v.description('')) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/task_notes',
    describeRoute({
      description: 'Retrieve or search task notes',
      operationId: 'task_notes_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.partial(
                    v.object({
                      data: v.pipe(v.array(TaskNoteSchema), v.description('result data')),
                      next: v.pipe(v.string(), v.description('Next Paginated page')),
                      previous: v.pipe(v.string(), v.description('Previous paginated page')),
                    }),
                  ),
                  v.description('Paginated Result'),
                ),
              ),
            },
          },
          description: 'OK',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['tasks:read', 'tasks:write'] }],
      tags: ['PracticeManagement'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
          page_size: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: 'Number of results to return per page.' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description('Number of results to return per page.'),
          ),
          task: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          since: v.pipe(v.string(), v.description('')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/task_notes',
    describeRoute({
      description: 'Create a task note',
      operationId: 'task_notes_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(TaskNoteSchema) } },
          description: 'Created',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['tasks:read', 'tasks:write'] }],
      tags: ['PracticeManagement'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          task: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          since: v.pipe(v.string(), v.description('')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/task_notes/:id',
    describeRoute({
      description: 'Retrieve an existing task note',
      operationId: 'task_notes_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TaskNoteSchema) } },
          description: 'OK',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['tasks:read', 'tasks:write'] }],
      tags: ['PracticeManagement'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          task: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          since: v.pipe(v.string(), v.description('')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/task_notes/:id',
    describeRoute({
      description: 'Update an existing task note',
      operationId: 'task_notes_update',
      responses: {
        '204': { content: {}, description: 'No Content' },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['tasks:read', 'tasks:write'] }],
      tags: ['PracticeManagement'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          task: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          since: v.pipe(v.string(), v.description('')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/task_notes/:id',
    describeRoute({
      description: 'Update an existing task note',
      operationId: 'task_notes_partial_update',
      responses: {
        '204': { content: {}, description: 'No Content' },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['tasks:read', 'tasks:write'] }],
      tags: ['PracticeManagement'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          task: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          since: v.pipe(v.string(), v.description('')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/task_statuses',
    describeRoute({
      description: 'Retrieve or search task statuses',
      operationId: 'task_statuses_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.partial(
                    v.object({
                      data: v.pipe(v.array(TaskStatusSchema), v.description('result data')),
                      next: v.pipe(v.string(), v.description('Next Paginated page')),
                      previous: v.pipe(v.string(), v.description('Previous paginated page')),
                    }),
                  ),
                  v.description('Paginated Result'),
                ),
              ),
            },
          },
          description: 'OK',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['tasks:read', 'tasks:write'] }],
      tags: ['PracticeManagement'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
          page_size: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: 'Number of results to return per page.' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description('Number of results to return per page.'),
          ),
          since: v.pipe(v.string(), v.description('')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/task_statuses',
    describeRoute({
      description: 'Create a task status',
      operationId: 'task_statuses_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(TaskStatusSchema) } },
          description: 'Created',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['tasks:read', 'tasks:write'] }],
      tags: ['PracticeManagement'],
    }),
    validator('query', v.partial(v.object({ since: v.pipe(v.string(), v.description('')) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/task_statuses/:id',
    describeRoute({
      description: 'Retrieve an existing task status',
      operationId: 'task_statuses_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TaskStatusSchema) } },
          description: 'OK',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['tasks:read', 'tasks:write'] }],
      tags: ['PracticeManagement'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator('query', v.partial(v.object({ since: v.pipe(v.string(), v.description('')) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/task_statuses/:id',
    describeRoute({
      description: 'Update an existing task status',
      operationId: 'task_statuses_update',
      responses: {
        '204': { content: {}, description: 'No Content' },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['tasks:read', 'tasks:write'] }],
      tags: ['PracticeManagement'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator('query', v.partial(v.object({ since: v.pipe(v.string(), v.description('')) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/task_statuses/:id',
    describeRoute({
      description: 'Update an existing task status',
      operationId: 'task_statuses_partial_update',
      responses: {
        '204': { content: {}, description: 'No Content' },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['tasks:read', 'tasks:write'] }],
      tags: ['PracticeManagement'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator('query', v.partial(v.object({ since: v.pipe(v.string(), v.description('')) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/task_templates',
    describeRoute({
      description: 'Retrieve or search task templates',
      operationId: 'task_templates_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.partial(
                    v.object({
                      data: v.pipe(v.array(TaskTemplateSchema), v.description('result data')),
                      next: v.pipe(v.string(), v.description('Next Paginated page')),
                      previous: v.pipe(v.string(), v.description('Previous paginated page')),
                    }),
                  ),
                  v.description('Paginated Result'),
                ),
              ),
            },
          },
          description: 'OK',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['tasks:read', 'tasks:write'] }],
      tags: ['PracticeManagement'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
          page_size: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: 'Number of results to return per page.' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description('Number of results to return per page.'),
          ),
          assignee_user: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          status: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          assignee_group: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          since: v.pipe(v.string(), v.description('')),
          category: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/task_templates',
    describeRoute({
      description: 'Create a task template',
      operationId: 'task_templates_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(TaskTemplateSchema) } },
          description: 'Created',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['tasks:read', 'tasks:write'] }],
      tags: ['PracticeManagement'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          assignee_user: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          status: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          assignee_group: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          since: v.pipe(v.string(), v.description('')),
          category: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/task_templates/:id',
    describeRoute({
      description: 'Retrieve an existing task template',
      operationId: 'task_templates_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TaskTemplateSchema) } },
          description: 'OK',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['tasks:read', 'tasks:write'] }],
      tags: ['PracticeManagement'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          assignee_user: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          status: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          assignee_group: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          since: v.pipe(v.string(), v.description('')),
          category: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/task_templates/:id',
    describeRoute({
      description: 'Update an existing task template',
      operationId: 'task_templates_update',
      responses: {
        '204': { content: {}, description: 'No Content' },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['tasks:read', 'tasks:write'] }],
      tags: ['PracticeManagement'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          assignee_user: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          status: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          assignee_group: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          since: v.pipe(v.string(), v.description('')),
          category: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/task_templates/:id',
    describeRoute({
      description: 'Update an existing task template',
      operationId: 'task_templates_partial_update',
      responses: {
        '204': { content: {}, description: 'No Content' },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['tasks:read', 'tasks:write'] }],
      tags: ['PracticeManagement'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          assignee_user: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          status: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          assignee_group: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          since: v.pipe(v.string(), v.description('')),
          category: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/tasks',
    describeRoute({
      description: 'Retrieve or search tasks',
      operationId: 'tasks_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.partial(
                    v.object({
                      data: v.pipe(v.array(TaskSchema), v.description('result data')),
                      next: v.pipe(v.string(), v.description('Next Paginated page')),
                      previous: v.pipe(v.string(), v.description('Previous paginated page')),
                    }),
                  ),
                  v.description('Paginated Result'),
                ),
              ),
            },
          },
          description: 'OK',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['tasks:read', 'tasks:write'] }],
      tags: ['PracticeManagement'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
          page_size: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: 'Number of results to return per page.' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description('Number of results to return per page.'),
          ),
          status: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          category: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          due_at_date: v.pipe(v.string(), v.description('')),
          due_at_unknown: v.pipe(v.string(), v.description('')),
          since: v.pipe(v.string(), v.description('')),
          due_at_since: v.pipe(v.string(), v.description('')),
          assignee_user: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          assignee_group: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          due_at_range: v.pipe(v.string(), v.description('')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/tasks',
    describeRoute({
      description: 'Create a task',
      operationId: 'tasks_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(TaskSchema) } },
          description: 'Created',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['tasks:read', 'tasks:write'] }],
      tags: ['PracticeManagement'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          status: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          category: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          due_at_date: v.pipe(v.string(), v.description('')),
          due_at_unknown: v.pipe(v.string(), v.description('')),
          since: v.pipe(v.string(), v.description('')),
          due_at_since: v.pipe(v.string(), v.description('')),
          assignee_user: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          assignee_group: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          due_at_range: v.pipe(v.string(), v.description('')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/tasks/:id',
    describeRoute({
      description: 'Retrieve an existing task',
      operationId: 'tasks_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TaskSchema) } },
          description: 'OK',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['tasks:read', 'tasks:write'] }],
      tags: ['PracticeManagement'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          status: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          category: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          due_at_date: v.pipe(v.string(), v.description('')),
          due_at_unknown: v.pipe(v.string(), v.description('')),
          since: v.pipe(v.string(), v.description('')),
          due_at_since: v.pipe(v.string(), v.description('')),
          assignee_user: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          assignee_group: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          due_at_range: v.pipe(v.string(), v.description('')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/tasks/:id',
    describeRoute({
      description: 'Update an existing task',
      operationId: 'tasks_update',
      responses: {
        '204': { content: {}, description: 'No Content' },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['tasks:read', 'tasks:write'] }],
      tags: ['PracticeManagement'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          status: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          category: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          due_at_date: v.pipe(v.string(), v.description('')),
          due_at_unknown: v.pipe(v.string(), v.description('')),
          since: v.pipe(v.string(), v.description('')),
          due_at_since: v.pipe(v.string(), v.description('')),
          assignee_user: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          assignee_group: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          due_at_range: v.pipe(v.string(), v.description('')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/tasks/:id',
    describeRoute({
      description: 'Update an existing task',
      operationId: 'tasks_partial_update',
      responses: {
        '204': { content: {}, description: 'No Content' },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['tasks:read', 'tasks:write'] }],
      tags: ['PracticeManagement'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          status: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          category: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          due_at_date: v.pipe(v.string(), v.description('')),
          due_at_unknown: v.pipe(v.string(), v.description('')),
          since: v.pipe(v.string(), v.description('')),
          due_at_since: v.pipe(v.string(), v.description('')),
          assignee_user: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          assignee_group: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          due_at_range: v.pipe(v.string(), v.description('')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transactions',
    describeRoute({
      description: 'Retrieve or search insurance transactions associated with billing line items',
      operationId: 'transactions_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.partial(
                    v.object({
                      data: v.pipe(
                        v.array(LineItemTransactionSchema),
                        v.description('result data'),
                      ),
                      next: v.pipe(v.string(), v.description('Next Paginated page')),
                      previous: v.pipe(v.string(), v.description('Previous paginated page')),
                    }),
                  ),
                  v.description('Paginated Result'),
                ),
              ),
            },
          },
          description: 'OK',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['billing:read', 'billing:write'] }],
      tags: ['Billing'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
          page_size: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: 'Number of results to return per page.' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description('Number of results to return per page.'),
          ),
          line_item: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          posted_date: v.pipe(v.string(), v.description('')),
          appointment: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          since: v.pipe(v.string(), v.description('')),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transactions/:id',
    describeRoute({
      description: 'Retrieve an existing insurance transaction',
      operationId: 'transactions_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LineItemTransactionSchema) } },
          description: 'OK',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: ['billing:read', 'billing:write'] }],
      tags: ['Billing'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          line_item: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          posted_date: v.pipe(v.string(), v.description('')),
          appointment: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
          since: v.pipe(v.string(), v.description('')),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/user_groups',
    describeRoute({
      description: 'Retrieve or search user groups',
      operationId: 'user_groups_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.partial(
                    v.object({
                      data: v.pipe(v.array(UserProfilesGroupSchema), v.description('result data')),
                      next: v.pipe(v.string(), v.description('Next Paginated page')),
                      previous: v.pipe(v.string(), v.description('Previous paginated page')),
                    }),
                  ),
                  v.description('Paginated Result'),
                ),
              ),
            },
          },
          description: 'OK',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: [] }],
      tags: ['Administrative'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
          page_size: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: 'Number of results to return per page.' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description('Number of results to return per page.'),
          ),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/user_groups/:id',
    describeRoute({
      description: 'Retrieve an existing user group',
      operationId: 'user_groups_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UserProfilesGroupSchema) } },
          description: 'OK',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: [] }],
      tags: ['Administrative'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users',
    describeRoute({
      description:
        'Retrieve or search users, `/api/users/current` can be used to identify logged in user, it will redirect to `/api/users/{current_user_id}`',
      operationId: 'users_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.partial(
                    v.object({
                      data: v.pipe(v.array(UserProfileSchema), v.description('result data')),
                      next: v.pipe(v.string(), v.description('Next Paginated page')),
                      previous: v.pipe(v.string(), v.description('Previous paginated page')),
                    }),
                  ),
                  v.description('Paginated Result'),
                ),
              ),
            },
          },
          description: 'OK',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: [] }],
      tags: ['Administrative'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
          page_size: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: 'Number of results to return per page.' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description('Number of results to return per page.'),
          ),
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users/:id',
    describeRoute({
      description:
        'Retrieve an existing user, `/api/users/current` can be used to identify logged in user, it will redirect to `/api/users/{current_user_id}`',
      operationId: 'users_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UserProfileSchema) } },
          description: 'OK',
        },
        '400': { content: {}, description: 'Bad Request' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Permission Denied' },
        '404': { content: {}, description: 'Not Found' },
        '405': { content: {}, description: 'Method Not Allowed' },
        '500': { content: {}, description: 'Internal Server Error' },
      },
      security: [{ drchrono_oauth2: [] }],
      tags: ['Administrative'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          doctor: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', description: '' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
