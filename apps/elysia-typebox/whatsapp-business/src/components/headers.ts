import { t } from 'elysia'

export const AccessControlAllowOriginHeaderSchema = t.String({ example: '*' })

export const AltSvcHeaderSchema = t.String({ example: 'h3=":443"; ma=86400' })

export const CacheControlHeaderSchema = t.String({
  example: 'private, no-cache, no-store, must-revalidate',
})

export const ConnectionHeaderSchema = t.String({ example: 'keep-alive' })

export const ContentLengthHeaderSchema = t.String({ example: '25' })

export const ContentEncodingHeaderSchema = t.String({ example: 'br' })

export const DateHeaderSchema = t.String({ example: 'Fri, 24 Jan 2025 00:48:41 GMT' })

export const ETagHeaderSchema = t.String({ example: '"eb11a43a8f1e633acc57540de90158ed9ede1eb6"' })

export const ExpiresHeaderSchema = t.String({ example: 'Sat, 01 Jan 2000 00:00:00 GMT' })

export const PragmaHeaderSchema = t.String({ example: 'no-cache' })

export const StrictTransportSecurityHeaderSchema = t.String({
  example: 'max-age=15552000; preload',
})

export const VaryHeaderSchema = t.String({ example: 'Accept-Encoding' })

export const CrossOriginResourcePolicyHeaderSchema = t.String({ example: 'cross-origin' })

export const XFBConnectionQualityHeaderSchema = t.String({
  example:
    'EXCELLENT; q=0.9, rtt=7, rtx=0, c=10, mss=1380, tbw=372, tp=-1, tpl=-1, uplat=527, ullat=0',
})

export const XFBDebugHeaderSchema = t.String({
  example:
    '52zkUgodnaVRhbBE+3RiGz6TnmjmDEGunwYd+vKSc4synE+Xii//dy6twB/7yKgOJiMUuV0OF248UAZ1qL3v0A==',
})

export const FacebookApiVersionHeaderSchema = t.String({ example: 'v22.0' })

export const XBusinessUseCaseUsageHeaderSchema = t.String({
  example:
    '{"102290129340398":[{"type":"whatsapp_business_management","call_count":1,"total_cputime":1,"total_time":1,"estimated_time_to_regain_access":0},{"type":"whatsapp","call_count":1,"total_cputime":1,"total_time":1,"estimated_time_to_regain_access":0}]}',
})

export const XAppUsageHeaderSchema = t.String({
  example: '{"call_count":0,"total_cputime":0,"total_time":0}',
})

export const XFbRequestIdHeaderSchema = t.String({ example: 'AGaOBl2yM-g8gdON-dhzl5y' })

export const XFbRevHeaderSchema = t.String({ example: '1019544279' })

export const XFbRlafrHeaderSchema = t.String({ example: '0' })

export const XFbTraceIdHeaderSchema = t.String({ example: 'E7riEe9OW2e' })

export const AccessControlAllowOrigin1HeaderSchema = AccessControlAllowOriginHeaderSchema

export const AltSvc1HeaderSchema = AltSvcHeaderSchema

export const CacheControl1HeaderSchema = CacheControlHeaderSchema

export const Connection1HeaderSchema = ConnectionHeaderSchema

export const ContentLength1HeaderSchema = ContentLengthHeaderSchema

export const Date1HeaderSchema = DateHeaderSchema

export const Expires1HeaderSchema = ExpiresHeaderSchema

export const Pragma1HeaderSchema = PragmaHeaderSchema

export const StrictTransportSecurity1HeaderSchema = StrictTransportSecurityHeaderSchema

export const Vary1HeaderSchema = VaryHeaderSchema

export const XFBConnectionQuality1HeaderSchema = XFBConnectionQualityHeaderSchema

export const XFBDebug1HeaderSchema = XFBDebugHeaderSchema

export const FacebookApiVersion1HeaderSchema = FacebookApiVersionHeaderSchema

export const XBusinessUseCaseUsage1HeaderSchema = XBusinessUseCaseUsageHeaderSchema

export const XFbRequestId1HeaderSchema = XFbRequestIdHeaderSchema

export const XFbRev1HeaderSchema = XFbRevHeaderSchema

export const XFbTraceId1HeaderSchema = XFbTraceIdHeaderSchema

export const AccessControlAllowOrigin2HeaderSchema = AccessControlAllowOriginHeaderSchema

export const AltSvc2HeaderSchema = AltSvcHeaderSchema

export const CacheControl2HeaderSchema = CacheControlHeaderSchema

export const Connection2HeaderSchema = ConnectionHeaderSchema

export const ContentLength2HeaderSchema = ContentLengthHeaderSchema

export const Date2HeaderSchema = DateHeaderSchema

export const Expires2HeaderSchema = ExpiresHeaderSchema

export const Pragma2HeaderSchema = PragmaHeaderSchema

export const StrictTransportSecurity2HeaderSchema = StrictTransportSecurityHeaderSchema

export const Vary2HeaderSchema = VaryHeaderSchema

export const XFBConnectionQuality2HeaderSchema = XFBConnectionQualityHeaderSchema

export const XFBDebug2HeaderSchema = XFBDebugHeaderSchema

export const FacebookApiVersion2HeaderSchema = FacebookApiVersionHeaderSchema

export const XBusinessUseCaseUsage2HeaderSchema = XBusinessUseCaseUsageHeaderSchema

export const XFbRequestId2HeaderSchema = XFbRequestIdHeaderSchema

export const XFbRev2HeaderSchema = XFbRevHeaderSchema

export const XFbTraceId2HeaderSchema = XFbTraceIdHeaderSchema

export const AccessControlAllowOrigin3HeaderSchema = AccessControlAllowOriginHeaderSchema

export const AltSvc3HeaderSchema = AltSvcHeaderSchema

export const CacheControl3HeaderSchema = CacheControlHeaderSchema

export const Connection3HeaderSchema = ConnectionHeaderSchema

export const ContentLength3HeaderSchema = ContentLengthHeaderSchema

export const Date3HeaderSchema = DateHeaderSchema

export const Expires3HeaderSchema = ExpiresHeaderSchema

export const Pragma3HeaderSchema = PragmaHeaderSchema

export const StrictTransportSecurity3HeaderSchema = StrictTransportSecurityHeaderSchema

export const Vary3HeaderSchema = VaryHeaderSchema

export const XFBConnectionQuality3HeaderSchema = XFBConnectionQualityHeaderSchema

export const XFBDebug3HeaderSchema = XFBDebugHeaderSchema

export const FacebookApiVersion3HeaderSchema = FacebookApiVersionHeaderSchema

export const XBusinessUseCaseUsage3HeaderSchema = XBusinessUseCaseUsageHeaderSchema

export const XFbRequestId3HeaderSchema = XFbRequestIdHeaderSchema

export const XFbRev3HeaderSchema = XFbRevHeaderSchema

export const XFbTraceId3HeaderSchema = XFbTraceIdHeaderSchema

export const AccessControlAllowOrigin4HeaderSchema = AccessControlAllowOriginHeaderSchema

export const AltSvc4HeaderSchema = AltSvcHeaderSchema

export const CacheControl4HeaderSchema = CacheControlHeaderSchema

export const Connection4HeaderSchema = ConnectionHeaderSchema

export const ContentLength4HeaderSchema = ContentLengthHeaderSchema

export const Date4HeaderSchema = DateHeaderSchema

export const Expires4HeaderSchema = ExpiresHeaderSchema

export const Pragma4HeaderSchema = PragmaHeaderSchema

export const StrictTransportSecurity4HeaderSchema = StrictTransportSecurityHeaderSchema

export const Vary4HeaderSchema = VaryHeaderSchema

export const XFBConnectionQuality4HeaderSchema = XFBConnectionQualityHeaderSchema

export const XFBDebug4HeaderSchema = XFBDebugHeaderSchema

export const FacebookApiVersion4HeaderSchema = FacebookApiVersionHeaderSchema

export const XBusinessUseCaseUsage4HeaderSchema = XBusinessUseCaseUsageHeaderSchema

export const XFbRequestId4HeaderSchema = XFbRequestIdHeaderSchema

export const XFbRev4HeaderSchema = XFbRevHeaderSchema

export const XFbTraceId4HeaderSchema = XFbTraceIdHeaderSchema

export const AccessControlAllowOrigin5HeaderSchema = AccessControlAllowOriginHeaderSchema

export const AltSvc5HeaderSchema = AltSvcHeaderSchema

export const CacheControl5HeaderSchema = CacheControlHeaderSchema

export const Connection5HeaderSchema = ConnectionHeaderSchema

export const ContentLength5HeaderSchema = ContentLengthHeaderSchema

export const Date5HeaderSchema = DateHeaderSchema

export const Expires5HeaderSchema = ExpiresHeaderSchema

export const Pragma5HeaderSchema = PragmaHeaderSchema

export const StrictTransportSecurity5HeaderSchema = StrictTransportSecurityHeaderSchema

export const Vary5HeaderSchema = VaryHeaderSchema

export const XFBConnectionQuality5HeaderSchema = XFBConnectionQualityHeaderSchema

export const XFBDebug5HeaderSchema = XFBDebugHeaderSchema

export const FacebookApiVersion5HeaderSchema = FacebookApiVersionHeaderSchema

export const XBusinessUseCaseUsage5HeaderSchema = XBusinessUseCaseUsageHeaderSchema

export const XFbRequestId5HeaderSchema = XFbRequestIdHeaderSchema

export const XFbRev5HeaderSchema = XFbRevHeaderSchema

export const XFbTraceId5HeaderSchema = XFbTraceIdHeaderSchema

export const AccessControlAllowOrigin6HeaderSchema = AccessControlAllowOriginHeaderSchema

export const AltSvc6HeaderSchema = AltSvcHeaderSchema

export const CacheControl6HeaderSchema = CacheControlHeaderSchema

export const Connection6HeaderSchema = ConnectionHeaderSchema

export const ContentLength6HeaderSchema = ContentLengthHeaderSchema

export const Date6HeaderSchema = DateHeaderSchema

export const Expires6HeaderSchema = ExpiresHeaderSchema

export const Pragma6HeaderSchema = PragmaHeaderSchema

export const StrictTransportSecurity6HeaderSchema = StrictTransportSecurityHeaderSchema

export const Vary6HeaderSchema = VaryHeaderSchema

export const XFBConnectionQuality6HeaderSchema = XFBConnectionQualityHeaderSchema

export const XFBDebug6HeaderSchema = XFBDebugHeaderSchema

export const FacebookApiVersion6HeaderSchema = FacebookApiVersionHeaderSchema

export const XBusinessUseCaseUsage6HeaderSchema = XBusinessUseCaseUsageHeaderSchema

export const XFbRequestId6HeaderSchema = XFbRequestIdHeaderSchema

export const XFbRev6HeaderSchema = XFbRevHeaderSchema

export const XFbTraceId6HeaderSchema = XFbTraceIdHeaderSchema

export const AccessControlAllowOrigin7HeaderSchema = AccessControlAllowOriginHeaderSchema

export const AltSvc7HeaderSchema = AltSvcHeaderSchema

export const CacheControl7HeaderSchema = CacheControlHeaderSchema

export const Connection7HeaderSchema = ConnectionHeaderSchema

export const ContentLength7HeaderSchema = ContentLengthHeaderSchema

export const Date7HeaderSchema = DateHeaderSchema

export const Expires7HeaderSchema = ExpiresHeaderSchema

export const Pragma7HeaderSchema = PragmaHeaderSchema

export const StrictTransportSecurity7HeaderSchema = StrictTransportSecurityHeaderSchema

export const Vary7HeaderSchema = VaryHeaderSchema

export const XFBConnectionQuality7HeaderSchema = XFBConnectionQualityHeaderSchema

export const XFBDebug7HeaderSchema = XFBDebugHeaderSchema

export const FacebookApiVersion7HeaderSchema = FacebookApiVersionHeaderSchema

export const XBusinessUseCaseUsage7HeaderSchema = XBusinessUseCaseUsageHeaderSchema

export const XFbRequestId7HeaderSchema = XFbRequestIdHeaderSchema

export const XFbRev7HeaderSchema = XFbRevHeaderSchema

export const XFbTraceId7HeaderSchema = XFbTraceIdHeaderSchema
