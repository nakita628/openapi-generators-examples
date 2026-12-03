import { t } from 'elysia'

export const AccountIdParamsSchema = t.String()

export const DeviceIdParamsSchema = t.String()

export const FeedbackIdParamsSchema = t.String()

export const FromDateParamsSchema = t.Date()

export const GroupIdParamsSchema = t.String()

export const LoginTypeParamsSchema = t.UnionEnum(['0', '1', '99', '100', '101'], {
  default: undefined,
})

export const McParamsSchema = t.String({ default: 'false' })

export const MeetingIdParamsSchema = t.Integer({ format: 'int64', maximum: 9007199254740991 })

export const MeetingId4MetricsParamsSchema = t.String()

export const MeetingId4RecordingParamsSchema = t.String()

export const MeetingIdNumberParamsSchema = t.String()

export const MeetingTypeParamsSchema = t.UnionEnum(['scheduled', 'live', 'upcoming'], {
  default: 'live',
})

export const MeetingTypePastParamsSchema = t.UnionEnum(['past', 'pastOne', 'live'], {
  default: 'live',
})

export const MeetingTypePast2ParamsSchema = t.UnionEnum(['past', 'pastOne', 'live'], {
  default: 'live',
})

export const MeetingTypePast3ParamsSchema = t.UnionEnum(['past', 'pastOne', 'live'], {
  default: 'live',
})

export const MeetingUUIDParamsSchema = t.String()

export const MemberIdParamsSchema = t.String()

export const NextPageTokenParamsSchema = t.String()

export const OccurrenceIdParamsSchema = t.String()

export const PageNumberParamsSchema = t.Integer({ maximum: 9007199254740991, default: 1 })

export const PageSizeParamsSchema = t.Integer({ maximum: 300, default: 30 })

export const PageSize4QosParamsSchema = t.Integer({ maximum: 10, default: 1 })

export const PageTokenParamsSchema = t.String()

export const ParticipantIdParamsSchema = t.String()

export const RecordingDeleteActionParamsSchema = t.UnionEnum(['trash', 'delete'], {
  default: 'trash',
})

export const RecordingIdParamsSchema = t.String()

export const RegistrantIdParamsSchema = t.String()

export const RegistrantStatusParamsSchema = t.UnionEnum(['pending', 'approved', 'denied'], {
  default: 'approved',
})

export const RoleIdParamsSchema = t.String()

export const SessionIdParamsSchema = t.String()

export const TSPIdParamsSchema = t.UnionEnum([1, 2], { default: undefined })

export const ToDateParamsSchema = t.Date()

export const TrackingSourceIdParamsSchema = t.String()

export const TransferEmailParamsSchema = t.String()

export const TransferMeetingParamsSchema = t.Boolean()

export const TransferRecordingParamsSchema = t.Boolean()

export const TransferWebinarParamsSchema = t.Boolean()

export const TrashParamsSchema = t.Boolean({ default: false })

export const UserIdParamsSchema = t.String()

export const WebhookIdParamsSchema = t.String()

export const WebinarIdParamsSchema = t.Integer({ format: 'int64', maximum: 9007199254740991 })

export const WebinarId4MetricsParamsSchema = t.String()

export const WebinarTypePastParamsSchema = t.UnionEnum(['past', 'live'], { default: 'live' })

export const WebinarTypePast2ParamsSchema = t.UnionEnum(['past', 'live'], { default: 'live' })

export const WebinarUUIDParamsSchema = t.String()

export const ZoomRoomIdParamsSchema = t.String()

export const TrashTypeParamsSchema = t.String({ default: 'meeting_recordings' })
