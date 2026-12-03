import { defineHandler } from 'hono/factory'
import { type, scope } from 'arktype'

export const ProblemSchema = type({
  'type?': 'string',
  'title?': 'string',
  'status?': 'number.integer',
  'detail?': 'string',
  'error?': 'string',
}).describe(
  "RFC 9457 problem details; the legacy 'error' member duplicates 'detail' for backward compatibility.",
)

export type Problem = typeof ProblemSchema.infer

export const CustomFieldSchema = type({
  'id?': 'number.integer',
  'title?': 'string',
  'type?': 'string',
  'masked?': 'number.integer',
  'value?': 'string',
}).describe(
  "A custom field value attached to an item. Fields restricted via 'Restrict Visibility to' (categories.role_visibility) are omitted entirely for users holding none of the required roles; their value is never decrypted nor returned. No admin bypass.",
)

export type CustomField = typeof CustomFieldSchema.infer

export const ItemSchema = type({
  'id?': 'number.integer',
  'revision?': type('number.integer').describe(
    'Monotonic revision of the item, bumped on every content change. Compare it against a cached copy to detect staleness; the larger value is the newer one.',
  ),
  'revision_changed_at?': type('number.integer | null').describe(
    'Unix UTC timestamp in seconds paired with revision. It changes on functional content revisions, never on reads or ciphertext-only rewrites; null means the date is unknown.',
  ),
  'label?': 'string',
  'description?': 'string',
  'pwd?': type('string').describe('Decrypted password'),
  'url?': 'string',
  'login?': 'string',
  'email?': 'string',
  'viewed_no?': 'number.integer',
  'fa_icon?': 'string | null',
  'inactif?': 'number.integer',
  'perso?': 'number.integer',
  'id_tree?': 'number.integer',
  'folder_label?': 'string | null',
  'path?': 'string',
  'totp?': 'string | null',
  'totp_algorithm?': "'sha1' | 'sha256' | 'sha512'",
  'totp_digits?': '6 | 8',
  'totp_period?': 'number.integer >= 1 & number.integer <= 86400',
  'favicon_url?': 'string | null',
  'tags?': 'string | null',
  'anyone_can_modify?': 'number.integer | string',
  'fields?': type(CustomFieldSchema).array(),
  'renewal_period?': type('number.integer >= 0 & number.integer <= 36500').describe(
    'Stored individual password renewal period in days; 0 disables only the individual policy. Available for personal and shared items, independently of folder expiration. The shortest active item/folder period applies. This value is not the calculated effective period. Expiration is advisory and does not block authorized reading. Ordinary renewal is inactive for all LAPR-linked items while the LAPR module is enabled.',
  ),
})

export type Item = typeof ItemSchema.infer

export const ItemSummarySchema = type({
  'id?': 'number.integer',
  'revision?': type('number.integer').describe(
    'Monotonic revision of the item, bumped on every content change. Compare it against a cached copy to detect staleness; the larger value is the newer one.',
  ),
  'revision_changed_at?': type('number.integer | null').describe(
    'Unix UTC timestamp in seconds paired with revision; null when the date is unknown.',
  ),
  'label?': 'string',
  'login?': 'string',
  'url?': 'string',
  'folder_id?': 'number.integer',
  'has_otp?': 'number.integer',
  'favicon_url?': 'string',
})

export type ItemSummary = typeof ItemSummarySchema.infer

export const ItemCreateBodySchema = type({
  label: 'string',
  folder_id: 'number.integer',
  password: 'string',
  'description?': 'string',
  login: 'string',
  email: 'string',
  url: 'string',
  tags: 'string',
  anyone_can_modify: 'number.integer',
  'icon?': 'string',
  'totp?': type('string').describe('Base32 secret or otpauth://totp provisioning URI'),
  'totp_algorithm?': "'sha1' | 'sha256' | 'sha512'",
  'totp_digits?': '6 | 8',
  'totp_period?': 'number.integer >= 1 & number.integer <= 86400',
  'fields?': type(type({ 'id?': 'number.integer', 'value?': 'string' })).array(),
  'renewal_period?': type('number.integer >= 0 & number.integer <= 36500').describe(
    'Stored individual password renewal period in days; 0 disables only the individual policy. Available for personal and shared items, independently of folder expiration. The shortest active item/folder period applies. This value is not the calculated effective period. Expiration is advisory and does not block authorized reading. Ordinary renewal is inactive for all LAPR-linked items while the LAPR module is enabled.',
  ),
})

export type ItemCreateBody = typeof ItemCreateBodySchema.infer

export const ItemUpdateBodySchema = type({
  id: 'number.integer',
  'revision?': type('number.integer').describe(
    'Optional precondition, not an updatable field: the revision the edit was based on. The update is refused with 409 when the server has moved on since. Omitting it keeps the previous last-writer-wins behaviour.',
  ),
  'label?': 'string',
  'password?': 'string',
  'description?': 'string',
  'login?': 'string',
  'email?': 'string',
  'url?': 'string',
  'tags?': 'string',
  'anyone_can_modify?': 'number.integer',
  'icon?': 'string',
  'folder_id?': 'number.integer',
  'totp?': type('string').describe(
    'Base32 secret, otpauth://totp provisioning URI, or an empty string to remove TOTP',
  ),
  'totp_algorithm?': "'sha1' | 'sha256' | 'sha512'",
  'totp_digits?': '6 | 8',
  'totp_period?': 'number.integer >= 1 & number.integer <= 86400',
  'fields?': type(type({ 'id?': 'number.integer', 'value?': 'string' })).array(),
  'renewal_period?': type('number.integer >= 0 & number.integer <= 36500').describe(
    'Stored individual password renewal period in days; 0 disables only the individual policy. Available for personal and shared items, independently of folder expiration. The shortest active item/folder period applies. This value is not the calculated effective period. Expiration is advisory and does not block authorized reading. Omission preserves the stored value. Changing the period does not reset password age. While LAPR is enabled, changing this value for a managed account or an endpoint connection credential returns HTTP 409; omitting it or resending the current value is allowed.',
  ),
})

export type ItemUpdateBody = typeof ItemUpdateBodySchema.infer

export const FolderCreateBodySchema = type('unknown')

export type FolderCreateBody = typeof FolderCreateBodySchema.infer

export const FolderUpdateBodySchema = type({
  id: type('number.integer').describe('Folder id to update (required).'),
  'title?': 'string',
  'parent_id?': type('number.integer').describe(
    'New parent id (move). Cross-domain personal ↔ shared moves are rejected (422).',
  ),
  'complexity?': type('0 | 20 | 38 | 48 | 60').describe(
    'Password complexity level. Must be one of the TeamPass levels; any other value is rejected with 422.',
  ),
  'duration?': 'number.integer',
  'create_auth_without?': type('number.integer').describe(
    "Allow item creation below the folder's minimum password strength (0/1). Omitted: preserve the current value, including when moving the folder.",
  ),
  'edit_auth_without?': type('number.integer').describe(
    "Allow item editing below the folder's minimum password strength (0/1). Omitted: preserve the current value, including when moving the folder.",
  ),
  'deletion_protected?': type('0 | 1').describe(
    'Administrative protection against accidental deletion (0/1). Only an administrator may change it. A protected folder also prevents deletion of an ancestor subtree containing it.',
  ),
  'icon?': 'string',
  'icon_selected?': 'string',
})

export type FolderUpdateBody = typeof FolderUpdateBodySchema.infer

export const CreatedResultSchema = type({
  'error?': 'boolean',
  'message?': 'string',
  'newId?': 'number.integer',
  'revision?': type('number.integer').describe('Revision allocated to the new item'),
  'revision_changed_at?': type('number.integer | null').describe(
    'Unix UTC timestamp in seconds paired with the allocated revision; null when the date is unknown.',
  ),
})

export type CreatedResult = typeof CreatedResultSchema.infer

export const FolderUpdateResultSchema = type({
  'error?': 'boolean',
  'message?': 'string',
  'id?': 'number.integer',
})

export type FolderUpdateResult = typeof FolderUpdateResultSchema.infer

export const FolderDeleteResultSchema = type({
  'error?': 'boolean',
  'message?': 'string',
  'deleted_folders?': type('number.integer[]').describe(
    'Ids of the folder and every descendant that was soft-deleted.',
  ),
  'deleted_items_count?': 'number.integer',
})

export type FolderDeleteResult = typeof FolderDeleteResultSchema.infer

export const FolderNodeSchema = scope({
  FolderNodeSchema: {
    'id?': 'number.integer',
    'title?': 'string',
    'isVisible?': 'boolean',
    'complexity?': [
      '0 | 20 | 38 | 48 | 60',
      '@',
      'Minimum password strength required for items in this folder. 0 when no rule is set.',
    ],
    'childrens?': 'FolderNodeSchema[]',
  },
}).export().FolderNodeSchema

export type FolderNode = typeof FolderNodeSchema.infer

export const WritableFolderSchema = type({
  id: 'number.integer',
  label: 'string',
  level: 'number.integer',
  parent_id: 'number.integer',
  first_position: 'number.integer',
  position: type('number.integer').describe(
    'MPTT left bound. The list is already sorted on it; use it to restore tree order after a client-side re-sort.',
  ),
  complexity: type('0 | 20 | 38 | 48 | 60').describe(
    'Minimum password strength required for items in this folder. 0 when no rule is set.',
  ),
  is_readonly: type('0 | 1').describe(
    '1 when the resolved item access type is R. ND/NE/NDNE are NOT read-only — check can_edit and can_delete.',
  ),
  access_type: type("'R' | 'W' | 'NE' | 'ND' | 'NDNE'").describe(
    "Effective access level for items contained in this folder, least-permissive-wins across all the user's roles (R > NDNE > NE = ND > W).",
  ),
  can_create: type('0 | 1').describe(
    'Item right: 1 when the user may create an item in this folder (false only for R). This does not authorize creating a subfolder.',
  ),
  can_edit: type('0 | 1').describe(
    'Item right: 1 when the user may edit existing items in this folder (false for NE, NDNE and R). This does not authorize renaming or moving the folder.',
  ),
  can_delete: type('0 | 1').describe(
    'Item right: 1 when the user may delete items in this folder (false for ND, NDNE and R). This does not authorize deleting the folder.',
  ),
  is_personal: type('0 | 1').describe(
    "1 when the folder is part of a personal folder tree; 0 for the shared domain. This endpoint only ever lists the caller's own personal folders, so in practice 1 means 'mine'.",
  ),
  is_personal_root: type('0 | 1').describe(
    '1 for the protected root of the personal folder domain. A personal root cannot be renamed, moved or deleted.',
  ),
  deletion_protected: type('0 | 1').describe(
    '1 when this folder itself is protected against accidental deletion.',
  ),
  contains_deletion_protected: type('0 | 1').describe(
    '1 when this folder or any descendant is protected, so deleting this subtree is blocked.',
  ),
  can_create_subfolder: type('0 | 1').describe(
    'Folder-management hint: 1 when POST /folder/create may use this folder as its parent according to the current access, read-only state, API create permission and global folder-management rules. The create route performs the final validation.',
  ),
  can_rename_folder: type('0 | 1').describe(
    'Folder-management hint: 1 when the source folder is eligible for rename according to the current access, read-only state, API update permission, global folder-management rules and personal-root protection. PUT /folder/update performs the final validation.',
  ),
  can_move_folder: type('0 | 1').describe(
    'Folder-management hint for the source only: 1 when the source folder is eligible to move. PUT /folder/update separately validates the chosen destination, including access, read-only state, cycles, personal/shared domain boundaries and root permission.',
  ),
  can_delete_folder: type('0 | 1').describe(
    'Folder-management hint: 1 when the source folder is eligible for deletion according to the current access, read-only state, API delete permission, global folder-management rules, personal-root protection and administrative deletion protection in its subtree. DELETE /folder/delete performs the final validation, including LAPR relationships at mutation time.',
  ),
})

export type WritableFolder = typeof WritableFolderSchema.infer

export const UserSchema = type({
  'id?': 'number.integer',
  'login?': 'string',
  'name?': 'string | null',
  'lastname?': 'string | null',
  'email?': 'string | null',
  'admin?': 'number.integer',
  'gestionnaire?': 'number.integer',
  'disabled?': 'number.integer',
  'last_connection_time?': 'number.integer | string | null',
  'is_ready_for_usage?': 'number.integer',
  'personal_folder?': 'number.integer',
  'auth_type?': 'string',
})

export type User = typeof UserSchema.infer

export const WebauthnCreateBodySchema = type({
  item_id: type('number.integer >= 1').describe(
    "Existing item the passkey is attached to. It inherits the item's folder rights, restriction and recycle bin.",
  ),
  rp_id: type('string').describe(
    'Relying party id requested by the site (a domain, e.g. github.com). Must be the host of the client data origin or one of its parent domains.',
  ),
  'rp_name?': type('string').narrow(
    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
  ),
  user_handle: type('string')
    .and(/^[A-Za-z0-9_-]+$/)
    .describe('Relying party user id (1 to 64 bytes), base64url.'),
  'user_name?': type('string').narrow(
    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
  ),
  'user_display_name?': type('string').narrow(
    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
  ),
  'pub_key_cred_params?': type(
    type('number.integer').or(type({ 'type?': 'string', 'alg?': 'number.integer' })),
  )
    .array()
    .describe(
      'Algorithms accepted by the relying party, as COSE identifiers or PublicKeyCredentialParameters objects. ES256 (-7) must be among them; an empty list means the WebAuthn default.',
    ),
  client_data_json: type('string')
    .and(/^[A-Za-z0-9_-]+$/)
    .describe(
      "Client data JSON built by the extension (type webauthn.create), base64url. Its origin must be the tab's real origin, taken from the browser, never from the page.",
    ),
  'user_verified?': type('boolean').describe(
    'Whether the extension verified the user (sets the UV flag).',
  ),
  'excluded_credential_ids?': type(
    type(
      type('string')
        .and(/^[A-Za-z0-9_-]+$/)
        .describe('Credential id, base64url.'),
    ).array(),
  )
    .and(type('unknown[] <= 100'))
    .describe('excludeCredentials of the relying party. A match answers 409.'),
})

export type WebauthnCreateBody = typeof WebauthnCreateBodySchema.infer

export const WebauthnCreatedCredentialSchema = type({
  id: type('number.integer').describe('TeamPass identifier of the passkey'),
  item_id: 'number.integer',
  rp_id: 'string',
  credential_id: type('string')
    .and(/^[A-Za-z0-9_-]+$/)
    .describe('Server-generated credential id, also the rawId of the PublicKeyCredential.'),
  user_handle: type('string')
    .and(/^[A-Za-z0-9_-]+$/)
    .describe('Relying party user id'),
  attestation_object: type('string')
    .and(/^[A-Za-z0-9_-]+$/)
    .describe('CBOR attestation object, format none.'),
  authenticator_data: type('string')
    .and(/^[A-Za-z0-9_-]+$/)
    .describe('Authenticator data, for AuthenticatorAttestationResponse.getAuthenticatorData().'),
  public_key: type('string')
    .and(/^[A-Za-z0-9_-]+$/)
    .describe('DER SubjectPublicKeyInfo, for AuthenticatorAttestationResponse.getPublicKey().'),
  public_key_algorithm: '-7',
  transports: 'string[]',
})

export type WebauthnCreatedCredential = typeof WebauthnCreatedCredentialSchema.infer

export const WebauthnCredentialSchema = type({
  'id?': 'number.integer',
  'credential_id?': type('string')
    .and(/^[A-Za-z0-9_-]+$/)
    .describe('Credential id'),
  'rp_id?': 'string',
  'rp_name?': 'string | null',
  'user_handle?': type('string')
    .and(/^[A-Za-z0-9_-]+$/)
    .describe('Relying party user id'),
  'user_name?': 'string | null',
  'user_display_name?': 'string | null',
  'item_id?': 'number.integer',
  'item_label?': 'string',
  'folder_id?': 'number.integer',
  'created_at?': type('number.integer').describe('Unix UTC timestamp'),
  'last_used_at?': type('number.integer | null').describe('Unix UTC timestamp'),
}).describe('Passkey metadata. Key material is never returned.')

export type WebauthnCredential = typeof WebauthnCredentialSchema.infer

export const WebauthnAssertBodySchema = type({
  credential_id: type('string')
    .and(/^[A-Za-z0-9_-]+$/)
    .describe('Credential id'),
  rp_id: type('string').describe(
    "Relying party id requested by the site. Must equal the passkey's.",
  ),
  client_data_json: type('string')
    .and(/^[A-Za-z0-9_-]+$/)
    .describe(
      'Client data JSON built by the extension (type webauthn.get), base64url. Signed as is.',
    ),
  'user_verified?': 'boolean',
})

export type WebauthnAssertBody = typeof WebauthnAssertBodySchema.infer

export const WebauthnAssertionSchema = type({
  credential_id: type('string')
    .and(/^[A-Za-z0-9_-]+$/)
    .describe('Credential id'),
  authenticator_data: type('string')
    .and(/^[A-Za-z0-9_-]+$/)
    .describe('Authenticator data'),
  signature: type('string')
    .and(/^[A-Za-z0-9_-]+$/)
    .describe('DER ECDSA signature of authenticatorData ‖ SHA-256(clientDataJSON)'),
  user_handle: type('string')
    .and(/^[A-Za-z0-9_-]+$/)
    .describe('Relying party user id'),
})

export type WebauthnAssertion = typeof WebauthnAssertionSchema.infer

export const DevicePairingClaimSchema = type({
  pairing_id: type('string').and(/^[a-f0-9]{32}$/),
  pairing_secret: type('string').and(/^[A-Za-z0-9_-]{43}$/),
  challenge: type('string').and(/^[A-Za-z0-9_-]{43}$/),
  public_key: type('string')
    .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
    .describe('Ephemeral RSA-3072 public PEM, exponent 65537; private keys are refused.'),
  device_label: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
})

export type DevicePairingClaim = typeof DevicePairingClaimSchema.infer

export const DevicePairingProofSchema = type({
  pairing_id: type('string').and(/^[a-f0-9]{32}$/),
  claim_id: type('string').and(/^[a-f0-9]{32}$/),
  verifier: type('string').and(/^[A-Za-z0-9_-]{43}$/),
})

export type DevicePairingProof = typeof DevicePairingProofSchema.infer

export const DevicePairingStateSchema = type({
  pairing_id: type('string').and(/^[a-f0-9]{32}$/),
  state:
    "'awaiting_scan' | 'awaiting_approval' | 'approved' | 'delivered' | 'completed' | 'rejected' | 'cancelled' | 'expired'",
  expires_at: 'number.integer',
  server_time: 'number.integer',
  poll_interval: '2',
  'claim_id?': type('string').and(/^[a-f0-9]{32}$/),
  'comparison_code?': type('string').and(/^[0-9]{6}$/),
  'key_fingerprint?': type('string').and(/^[a-f0-9]{64}$/),
  'handoff?': type({
    version: '1',
    algorithm: "'RSA-OAEP-256'",
    key_fingerprint: 'string',
    ciphertext: type('string').describe(
      'Base64url OAEP ciphertext of the 64 ASCII PAT characters. SHA-256, MGF1-SHA256, empty label.',
    ),
    server_url: 'string.url',
    username: 'string',
    delivery_until: 'number.integer',
    credential_id: 'number.integer',
    credential_expires_at: 'number.integer',
  }),
})

export type DevicePairingState = typeof DevicePairingStateSchema.infer

export const DevicePairingCapabilitiesSchema = type({
  type: "'teampass.device-pairing'",
  version: '1',
  experimental: 'true',
  algorithm: "'RSA-OAEP-256'",
  key_bits: '3072',
  'credential_status?': 'true',
  'credential_lifetime_days?': 'number.integer >= 1 & number.integer <= 3650',
  ttl: '180',
  poll_interval: '2',
})

export type DevicePairingCapabilities = typeof DevicePairingCapabilitiesSchema.infer

export const OfflineVaultPolicySchema = type({
  enabled: type('boolean').describe('The administrator allows offline vaults on this instance'),
  allowed: type('boolean').describe(
    'enabled, the caller is not an administrator, and holds an allowed role. false: the client erases its copy',
  ),
  reason: type("'disabled' | 'admin' | 'role_not_allowed' | null").describe(
    'Why allowed is false; null when allowed',
  ),
  retention_days: type({
    max: type('number.integer >= 1 & number.integer <= 365').describe(
      'Longest time a copy may live without a successful contact',
    ),
    default: 'number.integer >= 1',
  }),
  totp_allowed: type('boolean').describe(
    'TOTP secrets may be kept in the copy. false: the client drops them before storing',
  ),
  personal_folders_allowed: type('boolean').describe(
    'Items of personal folders may be kept in the copy',
  ),
  min_sync_interval_minutes: type('number.integer >= 15 & number.integer <= 1440').describe(
    'Shortest interval between two automatic synchronizations',
  ),
})

export type OfflineVaultPolicy = typeof OfflineVaultPolicySchema.infer

export const SecureSendPolicySchema = type({
  enabled: type('boolean').describe('One-time view links and secure_send_api_enabled are both on'),
  item_send_allowed: type('boolean').describe(
    'enabled, and the caller is not an administrator (administrators have no item access)',
  ),
  note_send_allowed: type('boolean').describe(
    'enabled, and note sends are allowed by the administrator (every account, administrators included)',
  ),
  require_passphrase: 'boolean',
  passphrase_max_bytes: '1024',
  note_max_bytes: type('16000').describe(
    'Maximum size of a note, in UTF-8 bytes of its five members together',
  ),
  days: type({ max: 'number.integer >= 1', default: 'number.integer >= 1' }),
  views: type({ max: 'number.integer >= 1', default: 'number.integer >= 1' }),
  public_address_available: type('boolean').describe(
    'A valid public Secure Send address is configured (public_address can be requested)',
  ),
  totp_allowed: type('boolean').describe(
    'false for read-only accounts: include_totp is then ignored',
  ),
  email: type({ allowed: 'boolean', configured: 'boolean' }),
  sender_name_shown: type('boolean').describe("The recipient sees the sender's display name"),
})

export type SecureSendPolicy = typeof SecureSendPolicySchema.infer

export const SecureSendNoteSchema = type({
  'title?': type('string').describe('Shown as the label'),
  'secret?': type('string').describe('Shown as the password'),
  'note?': type('string').describe('Shown as the description, line breaks kept'),
  'login?': 'string',
  'url?': 'string',
  '+': 'reject',
}).describe(
  'Content of a note send. Every member is an optional string (null = omitted); secret or note must be non-blank (else 400 empty_note). Together at most note_max_bytes UTF-8 bytes. title, login and url are trimmed.',
)

export type SecureSendNote = typeof SecureSendNoteSchema.infer

export const SecureSendCreateBodySchema = type('unknown').describe(
  'Unknown members are refused (400). A null optional member counts as omitted. An item send needs item_id and refuses note; a note send needs note and refuses item_id and include_totp.',
)

export type SecureSendCreateBody = typeof SecureSendCreateBodySchema.infer

export const SecureSendCreatedSchema = type({
  id: type('number.integer').describe('Link identifier, the id of DELETE /secureSend/revoke'),
  type: "'item' | 'note'",
  url: type('string.url').describe(
    'Bearer secret: anyone holding it (and the passphrase, if any) can open the link',
  ),
  item_id: type('number.integer | null').describe('null for a note'),
  expires_at: type('number.integer').describe('Unix timestamp'),
  max_views: 'number.integer',
  has_passphrase: 'boolean',
  public_address: 'boolean',
  totp_included: type('boolean').describe('Always false for a note'),
  description_truncated: type('boolean').describe(
    'The item description was shortened to fit the link storage (always false for a note)',
  ),
  email_queued: 'boolean',
})

export type SecureSendCreated = typeof SecureSendCreatedSchema.infer

export const SecureSendLinkSchema = type({
  id: type('number.integer').describe('Link identifier, the id of DELETE /secureSend/revoke'),
  type: "'item' | 'note'",
  item_id: type('number.integer | null').describe('null for a note'),
  folder_id: type('number.integer | null').describe('Current folder of the item; null for a note'),
  label: type('string | null').describe(
    'Current item label (HTML entities decoded: escape it when rendering); null for a note, whose title only exists inside the encrypted link',
  ),
  has_passphrase: 'boolean',
  expires_at: type('number.integer').describe('Unix timestamp'),
  max_views: 'number.integer',
  remaining_views: 'number.integer >= 0',
  suspended: type('boolean').describe(
    'The link cannot be opened while a policy forbids it (note sends disabled, or a passphrase now required); it still counts and can be revoked',
  ),
  email_status: type("'queued' | 'accepted' | 'failed' | 'not_sent' | 'unknown' | null").describe(
    'Email invitation outcome; null when the link was not emailed. accepted means accepted by the mail server, not delivered',
  ),
})

export type SecureSendLink = typeof SecureSendLinkSchema.infer

export const SecureSendRevokedSchema = type({
  id: type('number.integer').describe('Identifier of the revoked link'),
})

export type SecureSendRevoked = typeof SecureSendRevokedSchema.infer

export const SecureSendProblemSchema = type(ProblemSchema).and(
  type({
    'reason?': type(
      "'secure_send_disabled' | 'invalid_payload' | 'invalid_email' | 'empty_note' | 'not_found' | 'not_allowed' | 'email_not_allowed' | 'notes_not_allowed' | 'passphrase_required' | 'cannot_decrypt' | 'totp_unusable' | 'email_requires_https' | 'email_rate_limited' | 'email_not_configured' | 'invalid_public_url' | 'server_error'",
    ).describe('Stable machine-readable cause; map it, not the detail text'),
  }),
)

export type SecureSendProblem = typeof SecureSendProblemSchema.infer

export const LimitParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  })
  .to('number.integer >= 0 & number.integer <= 500')
export const OffsetParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  })
  .to('number.integer >= 0')
export const IdempotencyKeyParamsSchema = type('string')
  .and(/^[!-~]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export const XTotalCountHeaderSchema = type('number.integer')
export const IdempotencyReplayedHeaderSchema = type("'true'")

export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' }

export const JwtTokenResponse = {
  description: 'Authentication succeeded',
  content: {
    'application/json': {
      schema: type({
        token: 'string',
        teampass_version: type('string')
          .and(/^\d+\.\d+\.\d+\.\d+$/)
          .describe(
            'Complete TeamPass server release version returned in the response body, outside the JWT.',
          ),
        teampass_version_major: type('string')
          .and(/^\d+\.\d+\.\d+$/)
          .describe(
            'Base TeamPass server version (major.minor.patch) returned in the response body.',
          ),
        teampass_version_minor: type('string')
          .and(/^\d+$/)
          .describe('Final TeamPass release revision component returned in the response body.'),
      }),
    },
  },
}
export const ExtensionSettingsResponse = {
  description: 'Browser extension connection settings',
  content: {
    'application/json': {
      schema: type({
        extension_fqdn: 'string',
        extension_key: 'string',
        extension_url: 'string',
        teampass_version: type('string')
          .and(/^\d+\.\d+\.\d+\.\d+$/)
          .describe(
            'Complete TeamPass server release version, refreshed independently of authentication.',
          ),
        teampass_version_major: type('string')
          .and(/^\d+\.\d+\.\d+$/)
          .describe('Base TeamPass server version (major.minor.patch).'),
        teampass_version_minor: type('string')
          .and(/^\d+$/)
          .describe('Final TeamPass release revision component.'),
      }),
    },
  },
}
export const BadRequestResponse = {
  description: 'Missing or invalid parameters',
  content: { 'application/problem+json': { schema: ProblemSchema } },
}
export const UnauthorizedResponse = {
  description: 'Missing, invalid or expired credentials/token',
  content: { 'application/problem+json': { schema: ProblemSchema } },
}
export const ForbiddenResponse = {
  description: 'Permission denied',
  content: { 'application/problem+json': { schema: ProblemSchema } },
}
export const NotFoundResponse = {
  description: 'Resource not found',
  content: { 'application/problem+json': { schema: ProblemSchema } },
}
export const MethodNotAllowedResponse = {
  description: 'HTTP method not supported for this endpoint (Allow header lists supported methods)',
  headers: { Allow: { schema: type('string') } },
  content: { 'application/problem+json': { schema: ProblemSchema } },
}
export const ConflictResponse = {
  description: 'The resource changed while the request was being processed',
  content: { 'application/problem+json': { schema: ProblemSchema } },
}
export const UnprocessableEntityResponse = {
  description: 'Validation failed',
  content: { 'application/problem+json': { schema: ProblemSchema } },
}
export const InternalErrorResponse = {
  description: 'Internal server error',
  content: { 'application/problem+json': { schema: ProblemSchema } },
}
export const ApiDisabledResponse = {
  description: 'API disabled in TeamPass settings',
  content: { 'application/problem+json': { schema: ProblemSchema } },
}
export const RateLimitedResponse = {
  description: 'Rate limit exceeded (api_rate_limit_per_minute, per user and per IP)',
  headers: {
    'Retry-After': {
      description: 'Seconds to wait before retrying',
      schema: type('number.integer'),
    },
  },
  content: { 'application/problem+json': { schema: ProblemSchema } },
}
export const HttpsRequiredResponse = {
  description:
    'Request rejected because api_require_https is enabled and the request was sent over plain HTTP',
  content: { 'application/problem+json': { schema: ProblemSchema } },
}

export const postAuthorizeHandler = defineHandler({
  form: {
    '~standard': type({ login: 'string', password: 'string', apikey: 'string' })['~standard'],
  },
  json: {
    '~standard': type({ login: 'string', password: 'string', apikey: 'string' })['~standard'],
  },
  response: {
    '~standard': type({
      token: 'string',
      teampass_version: type('string')
        .and(/^\d+\.\d+\.\d+\.\d+$/)
        .describe(
          'Complete TeamPass server release version returned in the response body, outside the JWT.',
        ),
      teampass_version_major: type('string')
        .and(/^\d+\.\d+\.\d+$/)
        .describe(
          'Base TeamPass server version (major.minor.patch) returned in the response body.',
        ),
      teampass_version_minor: type('string')
        .and(/^\d+$/)
        .describe('Final TeamPass release revision component returned in the response body.'),
    })['~standard'],
  },
})

export const postAuthorizeTokenHandler = defineHandler({
  form: {
    '~standard': type({ login: 'string', token: type('string').and(/^[a-f0-9]{64}$/) })[
      '~standard'
    ],
  },
  json: {
    '~standard': type({ login: 'string', token: type('string').and(/^[a-f0-9]{64}$/) })[
      '~standard'
    ],
  },
  response: {
    '~standard': type({
      token: 'string',
      teampass_version: type('string')
        .and(/^\d+\.\d+\.\d+\.\d+$/)
        .describe(
          'Complete TeamPass server release version returned in the response body, outside the JWT.',
        ),
      teampass_version_major: type('string')
        .and(/^\d+\.\d+\.\d+$/)
        .describe(
          'Base TeamPass server version (major.minor.patch) returned in the response body.',
        ),
      teampass_version_minor: type('string')
        .and(/^\d+$/)
        .describe('Final TeamPass release revision component returned in the response body.'),
    })['~standard'],
  },
})

export const postAuthLogoutHandler = defineHandler({
  response: { '~standard': type({ 'error?': 'boolean', 'message?': 'string' })['~standard'] },
})

export const getItemGetHandler = defineHandler({
  query: {
    '~standard': type({
      'id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'label?': 'string',
      'description?': 'string',
      'like?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('0 | 1'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 500'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
    })['~standard'],
  },
  response: { '~standard': type(ItemSchema).array()['~standard'] },
})

export const getItemInFoldersHandler = defineHandler({
  query: {
    '~standard': type({
      folders: 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 500'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
    })['~standard'],
  },
  response: { '~standard': type(ItemSchema).array()['~standard'] },
})

export const getItemFindByUrlHandler = defineHandler({
  query: { '~standard': type({ url: 'string' })['~standard'] },
  response: { '~standard': type(ItemSummarySchema).array()['~standard'] },
})

export const getItemGetOtpHandler = defineHandler({
  query: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'otp_code?': 'string',
      'expires_in?': 'number.integer',
      'item_id?': 'number.integer',
      'algorithm?': "'sha1' | 'sha256' | 'sha512'",
      'digits?': '6 | 8',
      'period?': 'number.integer >= 1 & number.integer <= 86400',
    })['~standard'],
  },
})

export const getItemChangesHandler = defineHandler({
  query: {
    '~standard': type({
      since: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'cursor?': type('number.integer').describe(
        'Cursor to store and send as `since` on the next call.',
      ),
      'has_more?': type('boolean').describe(
        'More changes are waiting: call again with the returned cursor.',
      ),
      'full_sync_required?': type('boolean').describe(
        'The cursor cannot be served. Rebuild the cache and adopt the returned cursor.',
      ),
      'changed?': type(ItemSchema).array(),
      'removed?': type(
        type({
          'id?': 'number.integer',
          'revision?': 'number.integer',
          'revision_changed_at?': type('number.integer').describe(
            'Unix UTC timestamp in seconds of the winning journal revision.',
          ),
          'reason?': type("'deleted' | 'purged' | 'out_of_scope'").describe(
            'deleted: soft deleted. purged: permanently removed. out_of_scope: still exists but no longer readable by the caller.',
          ),
        }),
      ).array(),
    })['~standard'],
  },
})

export const getItemAllTagsHandler = defineHandler({
  response: { '~standard': type('string[]')['~standard'] },
})

export const postItemCreateHandler = defineHandler({
  header: {
    '~standard': type({
      'idempotency-key?': type('string')
        .and(/^[!-~]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  json: { '~standard': ItemCreateBodySchema['~standard'] },
  response: { '~standard': CreatedResultSchema['~standard'] },
})

export const putItemUpdateHandler = defineHandler({
  json: { '~standard': ItemUpdateBodySchema['~standard'] },
  response: {
    '~standard': type({
      'error?': 'boolean',
      'message?': 'string',
      'item_id?': 'number.integer',
      'revision?': type('number.integer').describe('Revision of the item after the update'),
      'revision_changed_at?': type('number.integer | null').describe(
        'Unix UTC timestamp in seconds paired with the returned revision; null when the date is unknown.',
      ),
    })['~standard'],
  },
})

export const deleteItemDeleteHandler = defineHandler({
  query: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'revision?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 4294967295'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'idempotency-key?': type('string')
        .and(/^[!-~]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'error?': 'boolean',
      'message?': 'string',
      'item_id?': 'number.integer',
      'revision?': type('number.integer').describe('Deletion revision exposed by item/changes'),
      'revision_changed_at?': type('number.integer | null').describe(
        'Unix UTC timestamp paired with the deletion revision',
      ),
    })['~standard'],
  },
})

export const getFolderListFoldersHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 500'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
    })['~standard'],
  },
  response: { '~standard': type(FolderNodeSchema).array()['~standard'] },
})

export const getFolderWritableFoldersHandler = defineHandler({
  response: { '~standard': type(WritableFolderSchema).array()['~standard'] },
})

export const postFolderCreateHandler = defineHandler({
  json: { '~standard': FolderCreateBodySchema['~standard'] },
  response: { '~standard': CreatedResultSchema['~standard'] },
})

export const putFolderUpdateHandler = defineHandler({
  json: { '~standard': FolderUpdateBodySchema['~standard'] },
  response: { '~standard': FolderUpdateResultSchema['~standard'] },
})

export const deleteFolderDeleteHandler = defineHandler({
  query: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': FolderDeleteResultSchema['~standard'] },
})

export const getUserListHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 500'),
    })['~standard'],
  },
  response: { '~standard': type(UserSchema).array()['~standard'] },
})

export const getMiscRefreshExtensionSettingsHandler = defineHandler({
  response: {
    '~standard': type({
      extension_fqdn: 'string',
      extension_key: 'string',
      extension_url: 'string',
      teampass_version: type('string')
        .and(/^\d+\.\d+\.\d+\.\d+$/)
        .describe(
          'Complete TeamPass server release version, refreshed independently of authentication.',
        ),
      teampass_version_major: type('string')
        .and(/^\d+\.\d+\.\d+$/)
        .describe('Base TeamPass server version (major.minor.patch).'),
      teampass_version_minor: type('string')
        .and(/^\d+$/)
        .describe('Final TeamPass release revision component.'),
    })['~standard'],
  },
})

export const postMiscRefreshExtensionSettingsHandler = defineHandler({
  response: {
    '~standard': type({
      extension_fqdn: 'string',
      extension_key: 'string',
      extension_url: 'string',
      teampass_version: type('string')
        .and(/^\d+\.\d+\.\d+\.\d+$/)
        .describe(
          'Complete TeamPass server release version, refreshed independently of authentication.',
        ),
      teampass_version_major: type('string')
        .and(/^\d+\.\d+\.\d+$/)
        .describe('Base TeamPass server version (major.minor.patch).'),
      teampass_version_minor: type('string')
        .and(/^\d+$/)
        .describe('Final TeamPass release revision component.'),
    })['~standard'],
  },
})

export const postWebauthnCreateHandler = defineHandler({
  json: { '~standard': WebauthnCreateBodySchema['~standard'] },
  response: { '~standard': WebauthnCreatedCredentialSchema['~standard'] },
})

export const getWebauthnListHandler = defineHandler({
  query: {
    '~standard': type({
      'rp_id?': 'string',
      'item_id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
    })['~standard'],
  },
  response: { '~standard': type(WebauthnCredentialSchema).array()['~standard'] },
})

export const postWebauthnAssertHandler = defineHandler({
  json: { '~standard': WebauthnAssertBodySchema['~standard'] },
  response: { '~standard': WebauthnAssertionSchema['~standard'] },
})

export const deleteWebauthnDeleteHandler = defineHandler({
  query: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'error?': 'boolean',
      'id?': 'number.integer',
      'item_id?': 'number.integer',
    })['~standard'],
  },
})

export const getOfflineVaultPolicyHandler = defineHandler({
  response: { '~standard': OfflineVaultPolicySchema['~standard'] },
})

export const getSecureSendPolicyHandler = defineHandler({
  response: { '~standard': SecureSendPolicySchema['~standard'] },
})

export const postSecureSendCreateHandler = defineHandler({
  json: { '~standard': SecureSendCreateBodySchema['~standard'] },
  response: { '~standard': SecureSendCreatedSchema['~standard'] },
})

export const getSecureSendListHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 500'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
    })['~standard'],
  },
  response: { '~standard': type(SecureSendLinkSchema).array()['~standard'] },
})

export const deleteSecureSendRevokeHandler = defineHandler({
  query: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': SecureSendRevokedSchema['~standard'] },
})

export const getOpenapiJsonHandler = defineHandler({
  response: { '~standard': type({})['~standard'] },
})

export const getDevicePairingCapabilitiesHandler = defineHandler({
  response: { '~standard': DevicePairingCapabilitiesSchema['~standard'] },
})

export const postDevicePairingCredentialStatusHandler = defineHandler({
  json: { '~standard': type({ token: type('string').and(/^[a-f0-9]{64}$/) })['~standard'] },
  response: {
    '~standard': type({
      credential_id: 'number.integer',
      state: "'active' | 'pending' | 'suspended' | 'invalidated'",
      reason: "'revoked' | 'expired' | 'access_removed' | 'keys_changed' | 'not_confirmed' | null",
      expires_at: 'number.integer | null',
      server_time: 'number.integer',
      server_url: 'string.url',
    })['~standard'],
  },
})

export const postDevicePairingClaimHandler = defineHandler({
  json: { '~standard': DevicePairingClaimSchema['~standard'] },
  response: { '~standard': DevicePairingStateSchema['~standard'] },
})

export const postDevicePairingStatusHandler = defineHandler({
  json: { '~standard': DevicePairingProofSchema['~standard'] },
  response: { '~standard': DevicePairingStateSchema['~standard'] },
})

export const postDevicePairingConsumeHandler = defineHandler({
  json: { '~standard': DevicePairingProofSchema['~standard'] },
  response: { '~standard': DevicePairingStateSchema['~standard'] },
})
