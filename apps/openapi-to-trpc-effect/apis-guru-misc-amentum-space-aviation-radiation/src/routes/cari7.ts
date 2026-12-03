import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const cari7Router = t.router({
  getCari7AmbientDose: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          altitude: Schema.Number.annotate({ jsonSchemaExamples: [11] }),
          latitude: Schema.Number.annotate({ jsonSchemaExamples: [30] }),
          longitude: Schema.Number.annotate({ jsonSchemaExamples: [30] }),
          year: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [2019] }),
          month: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [12] }),
          day: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          utc: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [3] }),
          particle: Schema.Literals([
            'total',
            'neutron',
            'photon',
            'e-',
            'e+',
            'mu-',
            'mu+',
            'proton',
            'pi-',
            'pi+',
            'deuteron',
            'triton',
            'helion',
            'alpha',
            'Li',
            'Be',
            'B',
            'C',
            'N',
            'O',
            'F',
            'Ne',
            'Na',
            'Mg',
            'Al',
            'Si',
            'P',
            'S',
            'Cl',
            'Ar',
            'K',
            'Ca',
            'Sc',
            'Ti',
            'V',
            'Cr',
            'Mn',
            'Fe',
          ]).annotate({ jsonSchemaExamples: ['total'] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'dose rate': Schema.optionalKey(
            Schema.Struct({
              units: Schema.optionalKey(Schema.String),
              value: Schema.optionalKey(Schema.Number),
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [{ 'dose rate': { units: 'uSv/hr', value: 2.322303291477743 } }],
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCari7EffectiveDose: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          altitude: Schema.Number.annotate({ jsonSchemaExamples: [11] }),
          latitude: Schema.Number.annotate({ jsonSchemaExamples: [30] }),
          longitude: Schema.Number.annotate({ jsonSchemaExamples: [30] }),
          year: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [2019] }),
          month: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [12] }),
          day: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          utc: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [3] }),
          particle: Schema.Literals([
            'total',
            'neutron',
            'photon',
            'e-',
            'e+',
            'mu-',
            'mu+',
            'proton',
            'pi-',
            'pi+',
            'deuteron',
            'triton',
            'helion',
            'alpha',
            'Li',
            'Be',
            'B',
            'C',
            'N',
            'O',
            'F',
            'Ne',
            'Na',
            'Mg',
            'Al',
            'Si',
            'P',
            'S',
            'Cl',
            'Ar',
            'K',
            'Ca',
            'Sc',
            'Ti',
            'V',
            'Cr',
            'Mn',
            'Fe',
          ]).annotate({ jsonSchemaExamples: ['total'] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'dose rate': Schema.optionalKey(
            Schema.Struct({
              units: Schema.optionalKey(Schema.String),
              value: Schema.optionalKey(Schema.Number),
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [{ 'dose rate': { units: 'uSv/hr', value: 2.1532952875056712 } }],
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
