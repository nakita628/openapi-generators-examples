import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const jsonRouter = t.router({
  getJsonEmailYOURAPIKEYHEREUSEREMAILHERE: t.procedure
    .input(type({ YOUR_API_KEY_HERE: 'string', USER_EMAIL_HERE: 'string' }))
    .output(
      type({
        'associated_names?': type({ 'names?': 'string[]', 'status?': 'string' }),
        'associated_phone_numbers?': type({ 'phone_numbers?': 'string[]', 'status?': 'string' }),
        'catch_all?': 'boolean',
        'common?': 'boolean',
        'deliverability?': 'string',
        'disposable?': 'boolean',
        'dns_valid?': 'boolean',
        'domain_age?': type({ 'human?': 'string', 'iso?': 'string', 'timestamp?': 'number' }),
        'domain_velocity?': 'string',
        'first_name?': 'string',
        'first_seen?': type({ 'human?': 'string', 'iso?': 'string', 'timestamp?': 'number' }),
        'fraud_score?': 'number',
        'frequent_complainer?': 'boolean',
        'generic?': 'boolean',
        'honeypot?': 'boolean',
        'leaked?': 'boolean',
        'message?': 'string',
        'overall_score?': 'number',
        'recent_abuse?': 'boolean',
        'request_id?': 'string',
        'sanitized_email?': 'string',
        'smtp_score?': 'number',
        'spam_trap_score?': 'string',
        'success?': 'boolean',
        'suggested_domain?': 'string',
        'suspect?': 'boolean',
        'timed_out?': 'boolean',
        'user_activity?': 'string',
        'valid?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getJsonPhoneYOURAPIKEYHEREUSERPHONEHERE: t.procedure
    .input(type({ YOUR_API_KEY_HERE: 'string', USER_PHONE_HERE: 'string', 'country?': 'string' }))
    .output(
      type({
        'VOIP?': 'boolean',
        'active?': 'boolean',
        'active_status?': 'string',
        'associated_email_addresses?': type({ 'emails?': 'string[]', 'status?': 'string' }),
        'carrier?': 'string',
        'city?': 'string',
        'country?': 'string',
        'dialing_code?': 'number',
        'do_not_call?': 'boolean',
        'formatted?': 'string',
        'fraud_score?': 'number',
        'leaked?': 'boolean',
        'line_type?': 'string',
        'local_format?': 'string',
        'mcc?': 'string',
        'message?': 'string',
        'mnc?': 'string',
        'name?': 'string',
        'prepaid?': 'string',
        'recent_abuse?': 'boolean',
        'region?': 'string',
        'request_id?': 'string',
        'risky?': 'boolean',
        'sms_domain?': 'string',
        'sms_email?': 'string',
        'spammer?': 'boolean',
        'success?': 'boolean',
        'timezone?': 'string',
        'user_activity?': 'string',
        'valid?': 'boolean',
        'zip_code?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getJsonUrlYOURAPIKEYHEREURLHERE: t.procedure
    .input(type({ YOUR_API_KEY_HERE: 'string', URL_HERE: 'string' }))
    .output(
      type({
        'adult?': 'boolean',
        'category?': 'string',
        'content_type?': 'string',
        'dns_valid?': 'boolean',
        'domain?': 'string',
        'domain_age?': type({ 'human?': 'string', 'iso?': 'string', 'timestamp?': 'number' }),
        'domain_rank?': 'number',
        'ip_address?': 'string',
        'malware?': 'boolean',
        'message?': 'string',
        'page_size?': 'number',
        'parking?': 'boolean',
        'phishing?': 'boolean',
        'request_id?': 'string',
        'risk_score?': 'number',
        'server?': 'string',
        'spamming?': 'boolean',
        'status_code?': 'number',
        'success?': 'boolean',
        'suspicious?': 'boolean',
        'unsafe?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
