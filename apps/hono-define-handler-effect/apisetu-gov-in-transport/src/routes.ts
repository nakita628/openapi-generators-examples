import { defineHandler } from 'hono/factory'
import { Schema } from 'effect'

export const AcademicCertificateSchemaSchema = Schema.Struct({
  CertificateData: Schema.Struct({
    Examination: Schema.Struct({
      month: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ jsonSchemaExamples: ['MARCH'] }),
      name: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ jsonSchemaExamples: ['SENION SCHOOL CERTIFICATE EXAMINATION'] }),
      year: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ jsonSchemaExamples: [2019] }),
    }),
    Performance: Schema.Struct({
      Subjects: Schema.Array(
        Schema.Struct({
          code: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({ jsonSchemaExamples: [30] }),
          gp: Schema.String.annotate({ jsonSchemaExamples: [''] }),
          gpMax: Schema.String.annotate({ jsonSchemaExamples: [''] }),
          grade: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({ jsonSchemaExamples: ['A2'] }),
          marksMax: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [''] }),
          marksMaxPractical: Schema.Number.check(Schema.isInt()).annotate({
            jsonSchemaExamples: [''],
          }),
          marksMaxTheory: Schema.Number.check(Schema.isInt()).annotate({
            jsonSchemaExamples: [''],
          }),
          marksPractical: Schema.Number.check(Schema.isInt()).annotate({
            jsonSchemaExamples: [17],
          }),
          marksTheory: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [70] }),
          marksTotal: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [87] }),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({ jsonSchemaExamples: ['ECONOMICS'] }),
        }),
      ),
      cgpa: Schema.String.annotate({ jsonSchemaExamples: [''] }),
      cgpaMax: Schema.String.annotate({ jsonSchemaExamples: [''] }),
      grade: Schema.String.annotate({ jsonSchemaExamples: [''] }),
      marksMax: Schema.String.annotate({ jsonSchemaExamples: [''] }),
      marksTotal: Schema.String.annotate({ jsonSchemaExamples: [''] }),
      percentage: Schema.String.annotate({ jsonSchemaExamples: [''] }),
      result: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ jsonSchemaExamples: ['PASS'] }),
      resultDate: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ jsonSchemaExamples: ['02-05-2019'] }),
      updateDate: Schema.String.annotate({ jsonSchemaExamples: [''] }),
    }),
    School: Schema.Struct({
      code: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ jsonSchemaExamples: [20020] }),
      name: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ jsonSchemaExamples: ['DELHI PUBLIC SCHOOL GURGAON'] }),
    }),
  }),
  IssuedBy: Schema.Struct({
    Organization: Schema.Struct({
      Address: Schema.Struct({
        country: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ).annotate({ jsonSchemaExamples: ['IN'] }),
        district: Schema.String.annotate({ jsonSchemaExamples: [''] }),
        house: Schema.String.annotate({ jsonSchemaExamples: [''] }),
        landmark: Schema.String.annotate({ jsonSchemaExamples: [''] }),
        line1: Schema.String.annotate({ jsonSchemaExamples: [''] }),
        line2: Schema.String.annotate({ jsonSchemaExamples: [''] }),
        locality: Schema.String.annotate({ jsonSchemaExamples: [''] }),
        pin: Schema.String.annotate({ jsonSchemaExamples: [''] }),
        state: Schema.String.annotate({ jsonSchemaExamples: [''] }),
        type: Schema.String.annotate({ jsonSchemaExamples: [''] }),
        vtc: Schema.String.annotate({ jsonSchemaExamples: [''] }),
      }),
      code: Schema.String.annotate({ jsonSchemaExamples: [''] }),
      name: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ jsonSchemaExamples: ['Central Board of Secondary Education'] }),
      tin: Schema.String.annotate({ jsonSchemaExamples: [''] }),
      type: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ jsonSchemaExamples: ['CG'] }),
      uid: Schema.String.annotate({ jsonSchemaExamples: [''] }),
    }),
  }),
  IssuedTo: Schema.Struct({
    Person: Schema.Struct({
      Address: Schema.Struct({
        country: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ).annotate({ jsonSchemaExamples: ['IN'] }),
        district: Schema.String.annotate({ jsonSchemaExamples: [''] }),
        house: Schema.String.annotate({ jsonSchemaExamples: [''] }),
        landmark: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        line1: Schema.String.annotate({ jsonSchemaExamples: [''] }),
        line2: Schema.String.annotate({ jsonSchemaExamples: [''] }),
        locality: Schema.String.annotate({ jsonSchemaExamples: [''] }),
        pin: Schema.String.annotate({ jsonSchemaExamples: [''] }),
        state: Schema.String.annotate({ jsonSchemaExamples: [''] }),
        type: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ).annotate({ jsonSchemaExamples: ['permanent'] }),
        vtc: Schema.String.annotate({ jsonSchemaExamples: [''] }),
      }),
      Photo: Schema.Struct({ format: Schema.String }),
      category: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ jsonSchemaExamples: ['SC'] }),
      disabilityStatus: Schema.String.annotate({ jsonSchemaExamples: [''] }),
      dob: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ jsonSchemaExamples: ['01-10-1988'] }),
      email: Schema.String.annotate({ jsonSchemaExamples: [''] }),
      gender: Schema.String.annotate({ jsonSchemaExamples: [''] }),
      maritalStatus: Schema.String.annotate({ jsonSchemaExamples: [''] }),
      motherName: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ jsonSchemaExamples: ['SUNITA DEVI'] }),
      name: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ jsonSchemaExamples: ['ANAND KUMAR'] }),
      phone: Schema.String.annotate({ jsonSchemaExamples: [''] }),
      religion: Schema.String.annotate({ jsonSchemaExamples: [''] }),
      swd: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ jsonSchemaExamples: ['PRAMOD KUMAR'] }),
      swdIndicator: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ jsonSchemaExamples: ['S'] }),
      title: Schema.String.annotate({ jsonSchemaExamples: [''] }),
      uid: Schema.String.annotate({ jsonSchemaExamples: [''] }),
    }),
  }),
  issueDate: Schema.String.annotate({ jsonSchemaExamples: [' '] }),
  issuedAt: Schema.String.annotate({ jsonSchemaExamples: [''] }),
  language: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ jsonSchemaExamples: [99] }),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ jsonSchemaExamples: ['Secondary School Certificate'] }),
  number: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1100044] }),
  status: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ jsonSchemaExamples: ['A'] }),
  type: Schema.String.annotate({ jsonSchemaExamples: ['SSCER'] }),
  validFromDate: Schema.String.annotate({ jsonSchemaExamples: [' '] }),
})

export type AcademicCertificateSchema = Schema.Schema.Type<typeof AcademicCertificateSchemaSchema>

export const ConsentArtifactSchemaSchema = Schema.Struct({
  consent: Schema.Struct({
    consentId: Schema.String.check(
      Schema.isUUID(),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({
      description: 'A unique consent id in UUID format.',
      jsonSchemaExamples: ['ea9c43aa-7f5a-4bf3-a0be-e1caa24737ba'],
    }),
    data: Schema.Struct({
      id: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
    }),
    dataConsumer: Schema.Struct({
      id: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
    }),
    dataProvider: Schema.Struct({
      id: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
    }),
    permission: Schema.Struct({
      access: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
      dateRange: Schema.Struct({
        from: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ).annotate({
          description: 'Date time format in UTC, includes miliseconds YYYY-MM-DDThh:mm:ss.vZ',
        }),
        to: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ).annotate({
          description: 'Date time format in UTC, includes miliseconds YYYY-MM-DDThh:mm:ss.vZ',
        }),
      }),
      frequency: Schema.Struct({
        repeats: Schema.Number,
        unit: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ),
        value: Schema.Number,
      }),
    }),
    purpose: Schema.Struct({
      description: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
    }),
    timestamp: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({
      description: 'Date time format in UTC, includes miliseconds YYYY-MM-DDThh:mm:ss.vZ',
    }),
    user: Schema.Struct({
      email: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
      idNumber: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
      idType: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
      mobile: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
    }),
  }),
  signature: Schema.Struct({ signature: Schema.String }),
})

export type ConsentArtifactSchema = Schema.Schema.Type<typeof ConsentArtifactSchemaSchema>

export const DrivingLicenseSchemaSchema = Schema.Struct({
  CertificateData: Schema.Struct({
    DrivingLicense: Schema.optionalKey(
      Schema.Struct({
        abbreviation: Schema.String.annotate({ jsonSchemaExamples: ['MCWG'] }),
        code: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ).annotate({ jsonSchemaExamples: ['NT'] }),
        description: Schema.String.annotate({
          jsonSchemaExamples: ['Motor Cycle with Gear(Non Transport)'],
        }),
        endorseDate: Schema.String.annotate({ jsonSchemaExamples: ['01-01-1990'] }),
        issueDate: Schema.String,
      }),
    ),
  }),
  IssuedBy: Schema.Struct({
    Organization: Schema.Struct({
      Address: Schema.Struct({
        country: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ).annotate({ jsonSchemaExamples: ['IN'] }),
        district: Schema.String.annotate({ jsonSchemaExamples: [''] }),
        house: Schema.String.annotate({ jsonSchemaExamples: [''] }),
        landmark: Schema.String.annotate({ jsonSchemaExamples: [''] }),
        line1: Schema.String.annotate({ jsonSchemaExamples: [''] }),
        line2: Schema.String.annotate({ jsonSchemaExamples: [''] }),
        locality: Schema.String.annotate({ jsonSchemaExamples: [''] }),
        pin: Schema.String.annotate({ jsonSchemaExamples: [''] }),
        state: Schema.String.annotate({ jsonSchemaExamples: [''] }),
        type: Schema.String.annotate({ jsonSchemaExamples: ['present'] }),
        vtc: Schema.String.annotate({ jsonSchemaExamples: [''] }),
      }),
      code: Schema.String.annotate({ jsonSchemaExamples: [''] }),
      name: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ jsonSchemaExamples: [''] }),
      tin: Schema.String.annotate({ jsonSchemaExamples: [''] }),
      type: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ jsonSchemaExamples: ['CG'] }),
      uid: Schema.String.annotate({ jsonSchemaExamples: [''] }),
    }),
  }),
  IssuedTo: Schema.Struct({
    Person: Schema.StructWithRest(
      Schema.Struct({
        Address: Schema.Struct({
          country: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({ jsonSchemaExamples: ['IN'] }),
          district: Schema.String.annotate({ jsonSchemaExamples: [''] }),
          house: Schema.String.annotate({ jsonSchemaExamples: [''] }),
          landmark: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          line1: Schema.String.annotate({ jsonSchemaExamples: [''] }),
          line2: Schema.String.annotate({ jsonSchemaExamples: [''] }),
          locality: Schema.String.annotate({ jsonSchemaExamples: [''] }),
          pin: Schema.String.annotate({ jsonSchemaExamples: [''] }),
          state: Schema.String.annotate({ jsonSchemaExamples: [''] }),
          type: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({ jsonSchemaExamples: ['permanent'] }),
          vtc: Schema.String.annotate({ jsonSchemaExamples: [''] }),
        }),
        Photo: Schema.Struct({ format: Schema.String }),
        dob: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ).annotate({ jsonSchemaExamples: ['01-10-1988'] }),
        email: Schema.String.annotate({ jsonSchemaExamples: [''] }),
        gender: Schema.String.annotate({ jsonSchemaExamples: ['M'] }),
        maritalStatus: Schema.String.annotate({ jsonSchemaExamples: [''] }),
        name: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ).annotate({ jsonSchemaExamples: ['ANAND KUMAR'] }),
        phone: Schema.String.annotate({ jsonSchemaExamples: [''] }),
        religion: Schema.String.annotate({ jsonSchemaExamples: [''] }),
        swd: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ).annotate({ jsonSchemaExamples: ['PRAMOD KUMAR'] }),
        swdIndicator: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ).annotate({ jsonSchemaExamples: ['S'] }),
        title: Schema.String.annotate({ jsonSchemaExamples: [''] }),
        uid: Schema.String.annotate({ jsonSchemaExamples: [''] }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        ['motherName', 'disabilityStatus', 'category'].every((key) => key in input),
      ),
    ),
  }),
  expiryDate: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['31-12-2010'] })),
  issueDate: Schema.String.annotate({ jsonSchemaExamples: ['01-01-1990'] }),
  issuedAt: Schema.String.annotate({ jsonSchemaExamples: ['New Delhi'] }),
  language: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ jsonSchemaExamples: [99] }),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ jsonSchemaExamples: ['Driving License'] }),
  number: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: ['DL012345678'] }),
  prevNumber: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1234] }),
  ),
  status: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ jsonSchemaExamples: ['A'] }),
  type: Schema.String.annotate({ jsonSchemaExamples: ['DRVLC'] }),
  validFromDate: Schema.String.annotate({ jsonSchemaExamples: ['01-01-1990'] }),
})

export type DrivingLicenseSchema = Schema.Schema.Type<typeof DrivingLicenseSchemaSchema>

export const VehicleRegistrationSchemaSchema = Schema.Struct({
  CertificateData: Schema.Struct({
    VehicleRegistration: Schema.optionalKey(
      Schema.Struct({
        Insurance: Schema.optionalKey(
          Schema.Struct({
            companyName: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
            policyNo: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
            ),
            validTill: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
          }),
        ),
        Vehicle: Schema.optionalKey(
          Schema.Struct({
            chasisNo: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
            ),
            class: Schema.optionalKey(Schema.Struct({})),
            color: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
            cubicCapacity: Schema.optionalKey(Schema.Struct({})),
            cylinder: Schema.optionalKey(Schema.Struct({})),
            engineNo: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
            fitTill: Schema.optionalKey(Schema.Struct({})),
            fuelDesc: Schema.optionalKey(Schema.Struct({})),
            make: Schema.optionalKey(Schema.Struct({})),
            mfgDate: Schema.optionalKey(Schema.Struct({})),
            model: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
            ),
            seatCapacity: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
            ),
            sleeperCapacity: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
            ),
            standingCapacity: Schema.optionalKey(Schema.Struct({})),
            unladenWeight: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
            ),
            wheelbase: Schema.optionalKey(Schema.Struct({})),
          }),
        ),
        financer: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ),
        normsDesc: Schema.String.annotate({ jsonSchemaExamples: ['SSCER'] }),
        statusDate: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ),
      }),
    ),
  }),
  IssuedBy: Schema.Struct({
    Organization: Schema.Struct({
      Address: Schema.Struct({
        country: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ).annotate({ jsonSchemaExamples: ['IN'] }),
        district: Schema.String.annotate({ jsonSchemaExamples: [''] }),
        house: Schema.String.annotate({ jsonSchemaExamples: [''] }),
        landmark: Schema.String.annotate({ jsonSchemaExamples: [''] }),
        line1: Schema.String.annotate({ jsonSchemaExamples: [''] }),
        line2: Schema.String.annotate({ jsonSchemaExamples: [''] }),
        locality: Schema.String.annotate({ jsonSchemaExamples: [''] }),
        pin: Schema.String.annotate({ jsonSchemaExamples: [''] }),
        state: Schema.String.annotate({ jsonSchemaExamples: [''] }),
        type: Schema.String.annotate({ jsonSchemaExamples: [''] }),
        vtc: Schema.String.annotate({ jsonSchemaExamples: [''] }),
      }),
      code: Schema.String.annotate({ jsonSchemaExamples: [''] }),
      name: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ jsonSchemaExamples: [''] }),
      tin: Schema.String.annotate({ jsonSchemaExamples: [''] }),
      type: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ jsonSchemaExamples: ['CG'] }),
      uid: Schema.String.annotate({ jsonSchemaExamples: [''] }),
    }),
  }),
  IssuedTo: Schema.Struct({
    Person: Schema.StructWithRest(
      Schema.Struct({
        Address: Schema.Struct({
          country: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({ jsonSchemaExamples: ['IN'] }),
          district: Schema.String.annotate({ jsonSchemaExamples: [''] }),
          house: Schema.String.annotate({ jsonSchemaExamples: [''] }),
          landmark: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          line1: Schema.String.annotate({ jsonSchemaExamples: [''] }),
          line2: Schema.String.annotate({ jsonSchemaExamples: [''] }),
          locality: Schema.String.annotate({ jsonSchemaExamples: [''] }),
          pin: Schema.String.annotate({ jsonSchemaExamples: [''] }),
          state: Schema.String.annotate({ jsonSchemaExamples: [''] }),
          type: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({ jsonSchemaExamples: ['permanent'] }),
          vtc: Schema.String.annotate({ jsonSchemaExamples: [''] }),
        }),
        Photo: Schema.Struct({ format: Schema.String }),
        dob: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ).annotate({ jsonSchemaExamples: ['01-10-1988'] }),
        email: Schema.String.annotate({ jsonSchemaExamples: [''] }),
        gender: Schema.String.annotate({ jsonSchemaExamples: [''] }),
        maritalStatus: Schema.String.annotate({ jsonSchemaExamples: [''] }),
        name: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ).annotate({ jsonSchemaExamples: ['ANAND KUMAR'] }),
        phone: Schema.String.annotate({ jsonSchemaExamples: [''] }),
        religion: Schema.String.annotate({ jsonSchemaExamples: [''] }),
        swd: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ).annotate({ jsonSchemaExamples: ['PRAMOD KUMAR'] }),
        swdIndicator: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ).annotate({ jsonSchemaExamples: ['S'] }),
        title: Schema.String.annotate({ jsonSchemaExamples: [''] }),
        uid: Schema.String.annotate({ jsonSchemaExamples: [''] }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        ['motherName', 'disabilityStatus', 'category'].every((key) => key in input),
      ),
    ),
  }),
  expiryDate: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [' '] })),
  issueDate: Schema.String.annotate({ jsonSchemaExamples: ['01-01-1980'] }),
  issuedAt: Schema.String.annotate({ jsonSchemaExamples: ['New Delhi'] }),
  language: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ jsonSchemaExamples: [99] }),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ jsonSchemaExamples: ['Vehicle Registration'] }),
  number: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: ['DL01AB1234'] }),
  status: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ jsonSchemaExamples: ['A'] }),
  type: Schema.String.annotate({ jsonSchemaExamples: ['RVCER'] }),
  validFromDate: Schema.String.annotate({ jsonSchemaExamples: [' '] }),
})

export type VehicleRegistrationSchema = Schema.Schema.Type<typeof VehicleRegistrationSchemaSchema>

export const ApiKeySecurityScheme = { in: 'header', name: 'X-APISETU-APIKEY', type: 'apiKey' }
export const ClientIdSecurityScheme = { in: 'header', name: 'X-APISETU-CLIENTID', type: 'apiKey' }

export const _400ErrorResponse = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        error: Schema.optionalKey(
          Schema.Literals([
            'missing_parameter',
            'invalid_parameter',
            'invalid_format',
            'invalid_txnid',
            'invalid_consentid',
          ]),
        ),
        errorDescription: Schema.optionalKey(
          Schema.Literals([
            'Please provide all mandatory parameters',
            'Bad request',
            'The format parameter is invalid',
            'The txnId parameter must be in UUID format',
            'The consentId parameter must be in UUID format',
          ]),
        ),
      }),
    },
  },
  description: 'Bad request',
}
export const _401ErrorResponse = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        error: Schema.optionalKey(
          Schema.Literals(['invalid_authentication', 'invalid_authorization']),
        ),
        errorDescription: Schema.optionalKey(
          Schema.Literals(['Authentication failed', 'You are not authorized to use this API']),
        ),
      }),
    },
  },
  description: 'Unauthorized access',
}
export const _404ErrorResponse = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        error: Schema.optionalKey(Schema.Literals(['record_not_found', 'url_not_found'])),
        errorDescription: Schema.optionalKey(
          Schema.Literals(['No record found', 'Your API url or path is incorrect']),
        ),
      }),
    },
  },
  description: 'No record found',
}
export const _500ErrorResponse = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        error: Schema.optionalKey(Schema.Literal('internal_server_error')),
        errorDescription: Schema.optionalKey(Schema.Literal('Internal server error')),
      }),
    },
  },
  description: 'Internal server error',
}
export const _502ErrorResponse = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        error: Schema.optionalKey(Schema.Literal('bad_gatewy')),
        errorDescription: Schema.optionalKey(
          Schema.Literal('Publisher service returned an invalid response'),
        ),
      }),
    },
  },
  description: 'Bad gateway',
}
export const _503ErrorResponse = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        error: Schema.optionalKey(Schema.Literal('service_unavailable')),
        errorDescription: Schema.optionalKey(
          Schema.Literal('Publisher service is temporarily unavailable'),
        ),
      }),
    },
  },
  description: 'Service unavailable',
}
export const _504ErrorResponse = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        error: Schema.optionalKey(Schema.Literal('gateway_timeout')),
        errorDescription: Schema.optionalKey(
          Schema.Literal('Publisher service did not respond in time'),
        ),
      }),
    },
  },
  description: 'Gateway timeout',
}

export const postDrvlcCertificateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      certificateParameters: Schema.optionalKey(
        Schema.Struct({
          DOB: Schema.String.annotate({
            description: 'Date of birth in DD-MM-YYYY format',
            jsonSchemaExamples: ['31-12-1980'],
          }),
          FullName: Schema.String.annotate({
            description: 'Full name',
            jsonSchemaExamples: ['Sunil Kumar'],
          }),
          UID: Schema.String.annotate({
            description: 'Aadhaar number',
            jsonSchemaExamples: ['123412341234'],
          }),
          dlno: Schema.String.annotate({
            description: 'Driving License No',
            jsonSchemaExamples: ['TN0119920009646. As per your Driving License.'],
          }),
        }),
      ),
      consentArtifact: Schema.optionalKey(ConsentArtifactSchemaSchema),
      format: Schema.Literals(['xml', 'pdf']).annotate({
        description: 'The format of the certificate in response.',
      }),
      txnId: Schema.String.check(Schema.isUUID()).annotate({
        description:
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        jsonSchemaExamples: ['f7f1469c-29b0-4325-9dfc-c567200a70f7'],
      }),
    }),
  ),
})

export const postFitcerCertificateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      certificateParameters: Schema.optionalKey(
        Schema.Struct({
          FullName: Schema.String.annotate({
            description: 'Full name',
            jsonSchemaExamples: ['Sunil Kumar'],
          }),
          UID: Schema.String.annotate({
            description: 'Aadhaar number',
            jsonSchemaExamples: ['123412341234'],
          }),
          chasis_no: Schema.String.annotate({
            description: 'Chassis No',
            jsonSchemaExamples: ['MBLKC12EFBGJ08420'],
          }),
          reg_no: Schema.String.annotate({
            description: 'Vehicle Registration No',
            jsonSchemaExamples: ['DL01AA0101'],
          }),
          swd_name: Schema.String.annotate({
            description: 'Son / Wife / Daughter of',
            jsonSchemaExamples: ['Person Name'],
          }),
        }),
      ),
      consentArtifact: Schema.optionalKey(ConsentArtifactSchemaSchema),
      format: Schema.Literals(['xml', 'pdf']).annotate({
        description: 'The format of the certificate in response.',
      }),
      txnId: Schema.String.check(Schema.isUUID()).annotate({
        description:
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        jsonSchemaExamples: ['f7f1469c-29b0-4325-9dfc-c567200a70f7'],
      }),
    }),
  ),
})

export const postRvcerCertificateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      certificateParameters: Schema.optionalKey(
        Schema.Struct({
          FullName: Schema.String.annotate({
            description: 'Full name',
            jsonSchemaExamples: ['Sunil Kumar'],
          }),
          UID: Schema.String.annotate({
            description: 'Aadhaar number',
            jsonSchemaExamples: ['123412341234'],
          }),
          chasis_no: Schema.String.annotate({
            description: 'Chassis No',
            jsonSchemaExamples: [
              'MBLKC12EFBGJ08420. As per your Vehicle Registration Certificate.',
            ],
          }),
          reg_no: Schema.String.annotate({
            description: 'Registration No',
            jsonSchemaExamples: ['DL01AA0101. As per your Vehicle Registration Certificate.'],
          }),
        }),
      ),
      consentArtifact: Schema.optionalKey(ConsentArtifactSchemaSchema),
      format: Schema.Literals(['xml', 'pdf']).annotate({
        description: 'The format of the certificate in response.',
      }),
      txnId: Schema.String.check(Schema.isUUID()).annotate({
        description:
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        jsonSchemaExamples: ['f7f1469c-29b0-4325-9dfc-c567200a70f7'],
      }),
    }),
  ),
})

export const postVhinscCertificateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      certificateParameters: Schema.optionalKey(
        Schema.Struct({
          FullName: Schema.String.annotate({
            description: 'Full name',
            jsonSchemaExamples: ['Sunil Kumar'],
          }),
          UID: Schema.String.annotate({
            description: 'Aadhaar number',
            jsonSchemaExamples: ['123412341234'],
          }),
          chasis_no: Schema.String.annotate({
            description: 'Chassis No',
            jsonSchemaExamples: ['MA3EJKD1S00A06535'],
          }),
          reg_no: Schema.String.annotate({
            description: 'Vehicle Registration No',
            jsonSchemaExamples: ['DL01AA0101'],
          }),
          swd_name: Schema.String.annotate({
            description: 'Son / Wife / Daughter of',
            jsonSchemaExamples: ['Veer Pratap Singh'],
          }),
        }),
      ),
      consentArtifact: Schema.optionalKey(ConsentArtifactSchemaSchema),
      format: Schema.Literal('pdf').annotate({
        description: 'The format of the certificate in response.',
      }),
      txnId: Schema.String.check(Schema.isUUID()).annotate({
        description:
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        jsonSchemaExamples: ['f7f1469c-29b0-4325-9dfc-c567200a70f7'],
      }),
    }),
  ),
})

export const postVhtaxCertificateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      certificateParameters: Schema.optionalKey(
        Schema.Struct({
          FullName: Schema.String.annotate({
            description: 'Full name',
            jsonSchemaExamples: ['Sunil Kumar'],
          }),
          UID: Schema.String.annotate({
            description: 'Aadhaar number',
            jsonSchemaExamples: ['123412341234'],
          }),
          chasis_no: Schema.String.annotate({
            description: 'Chassis No',
            jsonSchemaExamples: [
              'MBLKC12EFBGJ08420. As per your Vehicle Registration Certificate.',
            ],
          }),
          reg_no: Schema.String.annotate({
            description: 'Vehicle Registration No',
            jsonSchemaExamples: ['DL01AA0101 As per your Vehicle Registration Certificate'],
          }),
          swd_name: Schema.String.annotate({
            description: 'Son / Wife / Daughter of',
            jsonSchemaExamples: ['Person Name. As per your Vehicle Registration Certificate'],
          }),
        }),
      ),
      consentArtifact: Schema.optionalKey(ConsentArtifactSchemaSchema),
      format: Schema.Literal('pdf').annotate({
        description: 'The format of the certificate in response.',
      }),
      txnId: Schema.String.check(Schema.isUUID()).annotate({
        description:
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        jsonSchemaExamples: ['f7f1469c-29b0-4325-9dfc-c567200a70f7'],
      }),
    }),
  ),
})
