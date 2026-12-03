import { t } from 'elysia'

export const AcademicCertificateSchemaSchema = t.Object({
  CertificateData: t.Object({
    Examination: t.Object({
      month: t.String({ minLength: 1, example: 'MARCH' }),
      name: t.String({ minLength: 1, example: 'SENION SCHOOL CERTIFICATE EXAMINATION' }),
      year: t.String({ minLength: 1, example: 2019 }),
    }),
    Performance: t.Object({
      Subjects: t.Array(
        t.Object({
          code: t.String({ minLength: 1, example: 30 }),
          gp: t.String({ example: '' }),
          gpMax: t.String({ example: '' }),
          grade: t.String({ minLength: 1, example: 'A2' }),
          marksMax: t.Integer({ maximum: 9007199254740991, example: '' }),
          marksMaxPractical: t.Integer({ maximum: 9007199254740991, example: '' }),
          marksMaxTheory: t.Integer({ maximum: 9007199254740991, example: '' }),
          marksPractical: t.Integer({ maximum: 9007199254740991, example: 17 }),
          marksTheory: t.Integer({ maximum: 9007199254740991, example: 70 }),
          marksTotal: t.Integer({ maximum: 9007199254740991, example: 87 }),
          name: t.String({ minLength: 1, example: 'ECONOMICS' }),
        }),
      ),
      cgpa: t.String({ example: '' }),
      cgpaMax: t.String({ example: '' }),
      grade: t.String({ example: '' }),
      marksMax: t.String({ example: '' }),
      marksTotal: t.String({ example: '' }),
      percentage: t.String({ example: '' }),
      result: t.String({ minLength: 1, example: 'PASS' }),
      resultDate: t.String({ minLength: 1, example: '02-05-2019' }),
      updateDate: t.String({ example: '' }),
    }),
    School: t.Object({
      code: t.String({ minLength: 1, example: 20020 }),
      name: t.String({ minLength: 1, example: 'DELHI PUBLIC SCHOOL GURGAON' }),
    }),
  }),
  IssuedBy: t.Object({
    Organization: t.Object({
      Address: t.Object({
        country: t.String({ minLength: 1, example: 'IN' }),
        district: t.String({ example: '' }),
        house: t.String({ example: '' }),
        landmark: t.String({ example: '' }),
        line1: t.String({ example: '' }),
        line2: t.String({ example: '' }),
        locality: t.String({ example: '' }),
        pin: t.String({ example: '' }),
        state: t.String({ example: '' }),
        type: t.String({ example: '' }),
        vtc: t.String({ example: '' }),
      }),
      code: t.String({ example: '' }),
      name: t.String({ minLength: 1, example: 'Central Board of Secondary Education' }),
      tin: t.String({ example: '' }),
      type: t.String({ minLength: 1, example: 'CG' }),
      uid: t.String({ example: '' }),
    }),
  }),
  IssuedTo: t.Object({
    Person: t.Object({
      Address: t.Object({
        country: t.String({ minLength: 1, example: 'IN' }),
        district: t.String({ example: '' }),
        house: t.String({ example: '' }),
        landmark: t.String({ example: null }),
        line1: t.String({ example: '' }),
        line2: t.String({ example: '' }),
        locality: t.String({ example: '' }),
        pin: t.String({ example: '' }),
        state: t.String({ example: '' }),
        type: t.String({ minLength: 1, example: 'permanent' }),
        vtc: t.String({ example: '' }),
      }),
      Photo: t.Object({ format: t.String() }),
      category: t.String({ minLength: 1, example: 'SC' }),
      disabilityStatus: t.String({ example: '' }),
      dob: t.String({ minLength: 1, example: '01-10-1988' }),
      email: t.String({ example: '' }),
      gender: t.String({ example: '' }),
      maritalStatus: t.String({ example: '' }),
      motherName: t.String({ minLength: 1, example: 'SUNITA DEVI' }),
      name: t.String({ minLength: 1, example: 'ANAND KUMAR' }),
      phone: t.String({ example: '' }),
      religion: t.String({ example: '' }),
      swd: t.String({ minLength: 1, example: 'PRAMOD KUMAR' }),
      swdIndicator: t.String({ minLength: 1, example: 'S' }),
      title: t.String({ example: '' }),
      uid: t.String({ example: '' }),
    }),
  }),
  issueDate: t.String({ example: ' ' }),
  issuedAt: t.String({ example: '' }),
  language: t.String({ minLength: 1, example: 99 }),
  name: t.String({ minLength: 1, example: 'Secondary School Certificate' }),
  number: t.Integer({ maximum: 9007199254740991, example: 1100044 }),
  status: t.String({ minLength: 1, example: 'A' }),
  type: t.String({ example: 'SSCER' }),
  validFromDate: t.String({ example: ' ' }),
})

export const ConsentArtifactSchemaSchema = t.Object({
  consent: t.Object({
    consentId: t.String({
      format: 'uuid',
      minLength: 1,
      example: 'ea9c43aa-7f5a-4bf3-a0be-e1caa24737ba',
      description: 'A unique consent id in UUID format.',
    }),
    data: t.Object({ id: t.String({ minLength: 1 }) }),
    dataConsumer: t.Object({ id: t.String({ minLength: 1 }) }),
    dataProvider: t.Object({ id: t.String({ minLength: 1 }) }),
    permission: t.Object({
      access: t.String({ minLength: 1 }),
      dateRange: t.Object({
        from: t.Date({
          description: 'Date time format in UTC, includes miliseconds YYYY-MM-DDThh:mm:ss.vZ',
        }),
        to: t.Date({
          description: 'Date time format in UTC, includes miliseconds YYYY-MM-DDThh:mm:ss.vZ',
        }),
      }),
      frequency: t.Object({
        repeats: t.Number(),
        unit: t.String({ minLength: 1 }),
        value: t.Number(),
      }),
    }),
    purpose: t.Object({ description: t.String({ minLength: 1 }) }),
    timestamp: t.Date({
      description: 'Date time format in UTC, includes miliseconds YYYY-MM-DDThh:mm:ss.vZ',
    }),
    user: t.Object({
      email: t.String({ minLength: 1 }),
      idNumber: t.String({ minLength: 1 }),
      idType: t.String({ minLength: 1 }),
      mobile: t.String({ minLength: 1 }),
    }),
  }),
  signature: t.Object({ signature: t.String() }),
})
