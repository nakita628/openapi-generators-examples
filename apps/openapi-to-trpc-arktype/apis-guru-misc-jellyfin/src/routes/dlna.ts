import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CodecProfileSchema,
  ContainerProfileSchema,
  DeviceIdentificationSchema,
  DeviceProfileInfoSchema,
  DeviceProfileSchema,
  DirectPlayProfileSchema,
  ResponseProfileSchema,
  SubtitleProfileSchema,
  TranscodingProfileSchema,
  XmlAttributeSchema,
} from '../components'

const t = initTRPC.create()

export const DlnaRouter = t.router({
  getDlnaProfileInfos: t.procedure.output(type(DeviceProfileInfoSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postDlnaProfiles: t.procedure.input(DeviceProfileSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getDlnaProfilesDefault: t.procedure.output(DeviceProfileSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getDlnaProfilesProfileId: t.procedure
    .input(type({ profileId: type('string').describe('Profile Id.') }))
    .output(DeviceProfileSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDlnaProfilesProfileId: t.procedure
    .input(
      type({
        profileId: type('string').describe('Profile id.'),
        'AlbumArtPn?': type('string | null').describe('Gets or sets the AlbumArtPn.'),
        'CodecProfiles?': type(type(CodecProfileSchema).array())
          .or('null')
          .describe('Gets or sets the CodecProfiles.'),
        'ContainerProfiles?': type(type(ContainerProfileSchema).array())
          .or('null')
          .describe('Gets or sets the ContainerProfiles.'),
        'DirectPlayProfiles?': type(type(DirectPlayProfileSchema).array())
          .or('null')
          .describe('Gets or sets the direct play profiles.'),
        'EnableAlbumArtInDidl?': type('boolean').describe(
          'Gets or sets a value indicating whether EnableAlbumArtInDidl.',
        ),
        'EnableMSMediaReceiverRegistrar?': type('boolean').describe(
          'Gets or sets a value indicating whether EnableMSMediaReceiverRegistrar.',
        ),
        'EnableSingleAlbumArtLimit?': type('boolean').describe(
          'Gets or sets a value indicating whether EnableSingleAlbumArtLimit.',
        ),
        'EnableSingleSubtitleLimit?': type('boolean').describe(
          'Gets or sets a value indicating whether EnableSingleSubtitleLimit.',
        ),
        'FriendlyName?': type('string | null').describe('Gets or sets the FriendlyName.'),
        'Id?': type('string | null').describe('Gets or sets the Id.'),
        'Identification?': DeviceIdentificationSchema,
        'IgnoreTranscodeByteRangeRequests?': type('boolean').describe(
          'Gets or sets a value indicating whether IgnoreTranscodeByteRangeRequests.',
        ),
        'Manufacturer?': type('string | null').describe('Gets or sets the Manufacturer.'),
        'ManufacturerUrl?': type('string | null').describe('Gets or sets the ManufacturerUrl.'),
        'MaxAlbumArtHeight?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('Gets or sets the MaxAlbumArtHeight.'),
        'MaxAlbumArtWidth?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('Gets or sets the MaxAlbumArtWidth.'),
        'MaxIconHeight?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Gets or sets the MaxIconHeight.'),
        'MaxIconWidth?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Gets or sets the MaxIconWidth.'),
        'MaxStaticBitrate?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Gets or sets the MaxStaticBitrate.'),
        'MaxStaticMusicBitrate?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Gets or sets the MaxStaticMusicBitrate.'),
        'MaxStreamingBitrate?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Gets or sets the MaxStreamingBitrate.'),
        'ModelDescription?': type('string | null').describe('Gets or sets the ModelDescription.'),
        'ModelName?': type('string | null').describe('Gets or sets the ModelName.'),
        'ModelNumber?': type('string | null').describe('Gets or sets the ModelNumber.'),
        'ModelUrl?': type('string | null').describe('Gets or sets the ModelUrl.'),
        'MusicStreamingTranscodingBitrate?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Gets or sets the MusicStreamingTranscodingBitrate.'),
        'Name?': type('string | null').describe('Gets or sets the Name.'),
        'ProtocolInfo?': type('string | null').describe('Gets or sets the ProtocolInfo.'),
        'RequiresPlainFolders?': type('boolean').describe(
          'Gets or sets a value indicating whether RequiresPlainFolders.',
        ),
        'RequiresPlainVideoItems?': type('boolean').describe(
          'Gets or sets a value indicating whether RequiresPlainVideoItems.',
        ),
        'ResponseProfiles?': type(type(ResponseProfileSchema).array())
          .or('null')
          .describe('Gets or sets the ResponseProfiles.'),
        'SerialNumber?': type('string | null').describe('Gets or sets the SerialNumber.'),
        'SonyAggregationFlags?': type('string | null').describe(
          'Gets or sets the content of the aggregationFlags element in the urn:schemas-sonycom:av namespace.',
        ),
        'SubtitleProfiles?': type(type(SubtitleProfileSchema).array())
          .or('null')
          .describe('Gets or sets the SubtitleProfiles.'),
        'SupportedMediaTypes?': type('string | null').describe(
          'Gets or sets the SupportedMediaTypes.',
        ),
        'TimelineOffsetSeconds?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('Gets or sets the TimelineOffsetSeconds.'),
        'TranscodingProfiles?': type(type(TranscodingProfileSchema).array())
          .or('null')
          .describe('Gets or sets the transcoding profiles.'),
        'UserId?': type('string | null').describe('Gets or sets the UserId.'),
        'XmlRootAttributes?': type(type(XmlAttributeSchema).array())
          .or('null')
          .describe('Gets or sets the XmlRootAttributes.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDlnaProfilesProfileId: t.procedure
    .input(type({ profileId: type('string').describe('Profile id.') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDlnaIconsFileName: t.procedure
    .input(type({ fileName: type('string').describe('The icon filename.') }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDlnaServerIdConnectionManager: t.procedure
    .input(type({ serverId: type('string').describe('Server UUID.') }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDlnaServerIdConnectionManagerConnectionManager: t.procedure
    .input(type({ serverId: type('string').describe('Server UUID.') }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDlnaServerIdConnectionManagerConnectionManagerXml: t.procedure
    .input(type({ serverId: type('string').describe('Server UUID.') }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDlnaServerIdConnectionManagerControl: t.procedure
    .input(type({ serverId: type('string').describe('Server UUID.') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDlnaServerIdContentDirectory: t.procedure
    .input(type({ serverId: type('string').describe('Server UUID.') }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDlnaServerIdContentDirectoryContentDirectory: t.procedure
    .input(type({ serverId: type('string').describe('Server UUID.') }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDlnaServerIdContentDirectoryContentDirectoryXml: t.procedure
    .input(type({ serverId: type('string').describe('Server UUID.') }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDlnaServerIdContentDirectoryControl: t.procedure
    .input(type({ serverId: type('string').describe('Server UUID.') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDlnaServerIdMediaReceiverRegistrar: t.procedure
    .input(type({ serverId: type('string').describe('Server UUID.') }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDlnaServerIdMediaReceiverRegistrarControl: t.procedure
    .input(type({ serverId: type('string').describe('Server UUID.') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDlnaServerIdMediaReceiverRegistrarMediaReceiverRegistrar: t.procedure
    .input(type({ serverId: type('string').describe('Server UUID.') }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDlnaServerIdMediaReceiverRegistrarMediaReceiverRegistrarXml: t.procedure
    .input(type({ serverId: type('string').describe('Server UUID.') }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDlnaServerIdDescription: t.procedure
    .input(type({ serverId: type('string').describe('Server UUID.') }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDlnaServerIdDescriptionXml: t.procedure
    .input(type({ serverId: type('string').describe('Server UUID.') }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDlnaServerIdIconsFileName: t.procedure
    .input(
      type({
        serverId: type('string').describe('Server UUID.'),
        fileName: type('string').describe('The icon filename.'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
