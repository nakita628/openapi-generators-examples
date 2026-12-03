import { t, type UnwrapSchema } from 'elysia'

export const Workinglocationv1Model = {
  GetWorkingLocationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetWorkingLocationBody: t.Object({
    locationType: t.Optional(
      t.UnionEnum(['INGESTION', 'SAGEMAKER'], {
        description:
          '<p>Specify the type of the working location.</p> <ul> <li> <p> <code>SAGEMAKER</code> – Use the Amazon S3 location as a temporary location to store data content when working with FinSpace Notebooks that run on SageMaker studio.</p> </li> <li> <p> <code>INGESTION</code> – Use the Amazon S3 location as a staging location to copy your data content and then use the location with the Changeset creation operation.</p> </li> </ul>',
        default: undefined,
      }),
    ),
  }),
} as const

export type Workinglocationv1Model = {
  [k in keyof typeof Workinglocationv1Model]: UnwrapSchema<(typeof Workinglocationv1Model)[k]>
}
