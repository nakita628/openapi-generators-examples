import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetComAmazonawsCloudtrailV20131101Cloudtrail20131101UpdateeventdatastoreModel =
  {
    UpdateEventDataStoreHeaders: t.Object({
      'x-amz-content-sha256': t.Optional(t.String()),
      'x-amz-date': t.Optional(t.String()),
      'x-amz-algorithm': t.Optional(t.String()),
      'x-amz-credential': t.Optional(t.String()),
      'x-amz-security-token': t.Optional(t.String()),
      'x-amz-signature': t.Optional(t.String()),
      'x-amz-signedheaders': t.Optional(t.String()),
      'x-amz-target': t.Literal(
        'com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.UpdateEventDataStore',
      ),
    }),
  } as const

export type XAmzTargetComAmazonawsCloudtrailV20131101Cloudtrail20131101UpdateeventdatastoreModel = {
  [
    k in keyof typeof XAmzTargetComAmazonawsCloudtrailV20131101Cloudtrail20131101UpdateeventdatastoreModel
  ]: UnwrapSchema<
    (typeof XAmzTargetComAmazonawsCloudtrailV20131101Cloudtrail20131101UpdateeventdatastoreModel)[k]
  >
}
