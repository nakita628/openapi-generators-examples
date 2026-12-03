import { t } from 'elysia'
import { ErrorSchema, TooManyRequestsSchema } from './schemas'

export const AcceptedResponseSchema = t.Void()

export const ActivitiesResponseSchema = t.Void()

export const BadRequestResponseSchema = t.Void()

export const CommentResponseSchema = t.Void()

export const CommentsResponseSchema = t.Void()

export const CommentsListResponseSchema = t.Void()

export const CompleteUserResponseSchema = t.Void()

export const ConnectionResponseSchema = t.Void()

export const ConnectionsResponseSchema = t.Void()

export const CreatedResponseSchema = t.Void()

export const ForbiddenResponseSchema = ErrorSchema

export const FoundResponseSchema = t.Void()

export const FoundHtmlResponseSchema = t.Void()

export const LegacyPlaylistResponseSchema = t.Void()

export const MetaUserResponseSchema = t.Void()

export const MetaUsersResponseSchema = t.Void()

export const NotFoundResponseSchema = ErrorSchema

export const PlaylistResponseSchema = t.Void()

export const PlaylistsResponseSchema = t.Void()

export const PlaylistsArrayResponseSchema = t.Void()

export const StreamsResponseSchema = t.Void()

export const SuccessResponseSchema = t.Void()

export const SuccessfulResponseSchema = t.Void()

export const TooManyRequestsResponseSchema = TooManyRequestsSchema

export const TrackResponseSchema = t.Void()

export const TracksResponseSchema = t.Void()

export const TracksListResponseSchema = t.Void()

export const UnauthorizedResponseSchema = t.Void()

export const UnprocessableEntityResponseSchema = ErrorSchema

export const UserResponseSchema = t.Void()

export const UsersResponseSchema = t.Void()

export const UsersListResponseSchema = t.Void()

export const WebProfilesResponseSchema = t.Void()
