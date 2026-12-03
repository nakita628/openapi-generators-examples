import { t } from 'elysia'

export const AnomalySchema = t.Object({
  eta: t.Optional(
    t.Object(
      { units: t.Optional(t.String()), value: t.Optional(t.Number()) },
      { description: 'Eta (arcsec) - easterly component of deflection of vertical.' },
    ),
  ),
  gravity_anomaly: t.Optional(
    t.Object(
      { units: t.Optional(t.String()), value: t.Optional(t.Number()) },
      { description: 'Gravity anomaly (mGal)\n' },
    ),
  ),
  xi: t.Optional(
    t.Object(
      { units: t.Optional(t.String()), value: t.Optional(t.Number()) },
      { description: 'Xi (arcsec) - northerly component of deflection of vertical.\n' },
    ),
  ),
})

export const HeightSchema = t.Object({
  height: t.Optional(
    t.Object(
      { units: t.Optional(t.String()), value: t.Optional(t.Number()) },
      { description: 'Geoid height (m)\n' },
    ),
  ),
})
