import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const ProblemSchema = v.pipe(
  v.pipe(
    v.object({
      type: v.optional(v.string(), 'about:blank'),
      title: v.optional(v.string()),
      status: v.optional(v.pipe(v.number(), v.integer())),
      detail: v.optional(v.string()),
      error: v.optional(v.string()),
    }),
    v.description(
      "RFC 9457 problem details; the legacy 'error' member duplicates 'detail' for backward compatibility.",
    ),
  ),
  v.metadata({ ref: 'Problem' }),
)

export type Problem = v.InferOutput<typeof ProblemSchema>

export const CustomFieldSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        title: v.string(),
        type: v.string(),
        masked: v.pipe(v.number(), v.integer()),
        value: v.string(),
      }),
    ),
    v.description(
      "A custom field value attached to an item. Fields restricted via 'Restrict Visibility to' (categories.role_visibility) are omitted entirely for users holding none of the required roles; their value is never decrypted nor returned. No admin bypass.",
    ),
  ),
  v.metadata({ ref: 'CustomField' }),
)

export type CustomField = v.InferOutput<typeof CustomFieldSchema>

export const ItemSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(v.number(), v.integer()),
      revision: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Monotonic revision of the item, bumped on every content change. Compare it against a cached copy to detect staleness; the larger value is the newer one.',
        ),
      ),
      revision_changed_at: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description(
          'Unix UTC timestamp in seconds paired with revision. It changes on functional content revisions, never on reads or ciphertext-only rewrites; null means the date is unknown.',
        ),
      ),
      label: v.string(),
      description: v.string(),
      pwd: v.pipe(v.string(), v.description('Decrypted password')),
      url: v.string(),
      login: v.string(),
      email: v.string(),
      viewed_no: v.pipe(v.number(), v.integer()),
      fa_icon: v.nullable(v.string()),
      inactif: v.pipe(v.number(), v.integer()),
      perso: v.pipe(v.number(), v.integer()),
      id_tree: v.pipe(v.number(), v.integer()),
      folder_label: v.nullable(v.string()),
      path: v.string(),
      totp: v.nullable(v.string()),
      totp_algorithm: v.picklist(['sha1', 'sha256', 'sha512']),
      totp_digits: v.union([v.literal(6), v.literal(8)]),
      totp_period: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(86400)),
      favicon_url: v.nullable(v.string()),
      tags: v.nullable(v.string()),
      anyone_can_modify: v.union([v.pipe(v.number(), v.integer()), v.string()]),
      fields: v.array(CustomFieldSchema),
      renewal_period: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(36500)),
        v.description(
          'Stored individual password renewal period in days; 0 disables only the individual policy. Available for personal and shared items, independently of folder expiration. The shortest active item/folder period applies. This value is not the calculated effective period. Expiration is advisory and does not block authorized reading. Ordinary renewal is inactive for all LAPR-linked items while the LAPR module is enabled.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'Item' }),
)

export type Item = v.InferOutput<typeof ItemSchema>

export const ItemSummarySchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(v.number(), v.integer()),
      revision: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Monotonic revision of the item, bumped on every content change. Compare it against a cached copy to detect staleness; the larger value is the newer one.',
        ),
      ),
      revision_changed_at: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description(
          'Unix UTC timestamp in seconds paired with revision; null when the date is unknown.',
        ),
      ),
      label: v.string(),
      login: v.string(),
      url: v.string(),
      folder_id: v.pipe(v.number(), v.integer()),
      has_otp: v.pipe(v.number(), v.integer()),
      favicon_url: v.string(),
    }),
  ),
  v.metadata({ ref: 'ItemSummary' }),
)

export type ItemSummary = v.InferOutput<typeof ItemSummarySchema>

export const ItemCreateBodySchema = v.pipe(
  v.object({
    label: v.string(),
    folder_id: v.pipe(v.number(), v.integer()),
    password: v.string(),
    description: v.optional(v.string()),
    login: v.string(),
    email: v.string(),
    url: v.string(),
    tags: v.string(),
    anyone_can_modify: v.pipe(v.number(), v.integer()),
    icon: v.optional(v.string()),
    totp: v.optional(
      v.pipe(v.string(), v.description('Base32 secret or otpauth://totp provisioning URI')),
    ),
    totp_algorithm: v.optional(v.picklist(['sha1', 'sha256', 'sha512']), 'sha1'),
    totp_digits: v.optional(v.union([v.literal(6), v.literal(8)]), 6),
    totp_period: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(86400)), 30),
    fields: v.optional(
      v.array(v.partial(v.object({ id: v.pipe(v.number(), v.integer()), value: v.string() }))),
    ),
    renewal_period: v.pipe(
      v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(36500)), 0),
      v.description(
        'Stored individual password renewal period in days; 0 disables only the individual policy. Available for personal and shared items, independently of folder expiration. The shortest active item/folder period applies. This value is not the calculated effective period. Expiration is advisory and does not block authorized reading. Ordinary renewal is inactive for all LAPR-linked items while the LAPR module is enabled.',
      ),
    ),
  }),
  v.metadata({ ref: 'ItemCreateBody' }),
)

export type ItemCreateBody = v.InferOutput<typeof ItemCreateBodySchema>

export const ItemUpdateBodySchema = v.pipe(
  v.object({
    id: v.pipe(v.number(), v.integer()),
    revision: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Optional precondition, not an updatable field: the revision the edit was based on. The update is refused with 409 when the server has moved on since. Omitting it keeps the previous last-writer-wins behaviour.',
        ),
      ),
    ),
    label: v.optional(v.string()),
    password: v.optional(v.string()),
    description: v.optional(v.string()),
    login: v.optional(v.string()),
    email: v.optional(v.string()),
    url: v.optional(v.string()),
    tags: v.optional(v.string()),
    anyone_can_modify: v.optional(v.pipe(v.number(), v.integer())),
    icon: v.optional(v.string()),
    folder_id: v.optional(v.pipe(v.number(), v.integer())),
    totp: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Base32 secret, otpauth://totp provisioning URI, or an empty string to remove TOTP',
        ),
      ),
    ),
    totp_algorithm: v.optional(v.picklist(['sha1', 'sha256', 'sha512'])),
    totp_digits: v.optional(v.union([v.literal(6), v.literal(8)])),
    totp_period: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(86400))),
    fields: v.optional(
      v.array(v.partial(v.object({ id: v.pipe(v.number(), v.integer()), value: v.string() }))),
    ),
    renewal_period: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(36500)),
        v.description(
          'Stored individual password renewal period in days; 0 disables only the individual policy. Available for personal and shared items, independently of folder expiration. The shortest active item/folder period applies. This value is not the calculated effective period. Expiration is advisory and does not block authorized reading. Omission preserves the stored value. Changing the period does not reset password age. While LAPR is enabled, changing this value for a managed account or an endpoint connection credential returns HTTP 409; omitting it or resending the current value is allowed.',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'ItemUpdateBody' }),
)

export type ItemUpdateBody = v.InferOutput<typeof ItemUpdateBodySchema>

export const FolderCreateBodySchema = v.pipe(v.any(), v.metadata({ ref: 'FolderCreateBody' }))

export type FolderCreateBody = v.InferOutput<typeof FolderCreateBodySchema>

export const FolderUpdateBodySchema = v.pipe(
  v.object({
    id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Folder id to update (required).')),
    title: v.optional(v.string()),
    parent_id: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'New parent id (move). Cross-domain personal ↔ shared moves are rejected (422).',
        ),
      ),
    ),
    complexity: v.optional(
      v.pipe(
        v.union([v.literal(0), v.literal(20), v.literal(38), v.literal(48), v.literal(60)]),
        v.description(
          'Password complexity level. Must be one of the TeamPass levels; any other value is rejected with 422.',
        ),
      ),
    ),
    duration: v.optional(v.pipe(v.number(), v.integer())),
    create_auth_without: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          "Allow item creation below the folder's minimum password strength (0/1). Omitted: preserve the current value, including when moving the folder.",
        ),
      ),
    ),
    edit_auth_without: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          "Allow item editing below the folder's minimum password strength (0/1). Omitted: preserve the current value, including when moving the folder.",
        ),
      ),
    ),
    deletion_protected: v.optional(
      v.pipe(
        v.union([v.literal(0), v.literal(1)]),
        v.description(
          'Administrative protection against accidental deletion (0/1). Only an administrator may change it. A protected folder also prevents deletion of an ancestor subtree containing it.',
        ),
      ),
    ),
    icon: v.optional(v.string()),
    icon_selected: v.optional(v.string()),
  }),
  v.metadata({ ref: 'FolderUpdateBody' }),
)

export type FolderUpdateBody = v.InferOutput<typeof FolderUpdateBodySchema>

export const CreatedResultSchema = v.pipe(
  v.partial(
    v.object({
      error: v.boolean(),
      message: v.string(),
      newId: v.pipe(v.number(), v.integer()),
      revision: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Revision allocated to the new item'),
      ),
      revision_changed_at: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description(
          'Unix UTC timestamp in seconds paired with the allocated revision; null when the date is unknown.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'CreatedResult' }),
)

export type CreatedResult = v.InferOutput<typeof CreatedResultSchema>

export const FolderUpdateResultSchema = v.pipe(
  v.partial(
    v.object({ error: v.boolean(), message: v.string(), id: v.pipe(v.number(), v.integer()) }),
  ),
  v.metadata({ ref: 'FolderUpdateResult' }),
)

export type FolderUpdateResult = v.InferOutput<typeof FolderUpdateResultSchema>

export const FolderDeleteResultSchema = v.pipe(
  v.partial(
    v.object({
      error: v.boolean(),
      message: v.string(),
      deleted_folders: v.pipe(
        v.array(v.pipe(v.number(), v.integer())),
        v.description('Ids of the folder and every descendant that was soft-deleted.'),
      ),
      deleted_items_count: v.pipe(v.number(), v.integer()),
    }),
  ),
  v.metadata({ ref: 'FolderDeleteResult' }),
)

export type FolderDeleteResult = v.InferOutput<typeof FolderDeleteResultSchema>

type FolderNodeType = {
  id?: number | undefined
  title?: string | undefined
  isVisible?: boolean | undefined
  complexity?: 0 | 20 | 38 | 48 | 60 | undefined
  childrens?: FolderNodeType[] | undefined
}

export const FolderNodeSchema: v.GenericSchema<FolderNodeType> = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(v.number(), v.integer()),
      title: v.string(),
      isVisible: v.boolean(),
      complexity: v.pipe(
        v.union([v.literal(0), v.literal(20), v.literal(38), v.literal(48), v.literal(60)]),
        v.description(
          'Minimum password strength required for items in this folder. 0 when no rule is set.',
        ),
      ),
      childrens: v.array(v.lazy(() => FolderNodeSchema)),
    }),
  ),
  v.metadata({ ref: 'FolderNode' }),
)

export type FolderNode = v.InferOutput<typeof FolderNodeSchema>

export const WritableFolderSchema = v.pipe(
  v.object({
    id: v.pipe(v.number(), v.integer()),
    label: v.string(),
    level: v.pipe(v.number(), v.integer()),
    parent_id: v.pipe(v.number(), v.integer()),
    first_position: v.pipe(v.number(), v.integer()),
    position: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'MPTT left bound. The list is already sorted on it; use it to restore tree order after a client-side re-sort.',
      ),
    ),
    complexity: v.pipe(
      v.union([v.literal(0), v.literal(20), v.literal(38), v.literal(48), v.literal(60)]),
      v.description(
        'Minimum password strength required for items in this folder. 0 when no rule is set.',
      ),
    ),
    is_readonly: v.pipe(
      v.union([v.literal(0), v.literal(1)]),
      v.description(
        '1 when the resolved item access type is R. ND/NE/NDNE are NOT read-only — check can_edit and can_delete.',
      ),
    ),
    access_type: v.pipe(
      v.picklist(['R', 'W', 'NE', 'ND', 'NDNE']),
      v.description(
        "Effective access level for items contained in this folder, least-permissive-wins across all the user's roles (R > NDNE > NE = ND > W).",
      ),
    ),
    can_create: v.pipe(
      v.union([v.literal(0), v.literal(1)]),
      v.description(
        'Item right: 1 when the user may create an item in this folder (false only for R). This does not authorize creating a subfolder.',
      ),
    ),
    can_edit: v.pipe(
      v.union([v.literal(0), v.literal(1)]),
      v.description(
        'Item right: 1 when the user may edit existing items in this folder (false for NE, NDNE and R). This does not authorize renaming or moving the folder.',
      ),
    ),
    can_delete: v.pipe(
      v.union([v.literal(0), v.literal(1)]),
      v.description(
        'Item right: 1 when the user may delete items in this folder (false for ND, NDNE and R). This does not authorize deleting the folder.',
      ),
    ),
    is_personal: v.pipe(
      v.union([v.literal(0), v.literal(1)]),
      v.description(
        "1 when the folder is part of a personal folder tree; 0 for the shared domain. This endpoint only ever lists the caller's own personal folders, so in practice 1 means 'mine'.",
      ),
    ),
    is_personal_root: v.pipe(
      v.union([v.literal(0), v.literal(1)]),
      v.description(
        '1 for the protected root of the personal folder domain. A personal root cannot be renamed, moved or deleted.',
      ),
    ),
    deletion_protected: v.pipe(
      v.union([v.literal(0), v.literal(1)]),
      v.description('1 when this folder itself is protected against accidental deletion.'),
    ),
    contains_deletion_protected: v.pipe(
      v.union([v.literal(0), v.literal(1)]),
      v.description(
        '1 when this folder or any descendant is protected, so deleting this subtree is blocked.',
      ),
    ),
    can_create_subfolder: v.pipe(
      v.union([v.literal(0), v.literal(1)]),
      v.description(
        'Folder-management hint: 1 when POST /folder/create may use this folder as its parent according to the current access, read-only state, API create permission and global folder-management rules. The create route performs the final validation.',
      ),
    ),
    can_rename_folder: v.pipe(
      v.union([v.literal(0), v.literal(1)]),
      v.description(
        'Folder-management hint: 1 when the source folder is eligible for rename according to the current access, read-only state, API update permission, global folder-management rules and personal-root protection. PUT /folder/update performs the final validation.',
      ),
    ),
    can_move_folder: v.pipe(
      v.union([v.literal(0), v.literal(1)]),
      v.description(
        'Folder-management hint for the source only: 1 when the source folder is eligible to move. PUT /folder/update separately validates the chosen destination, including access, read-only state, cycles, personal/shared domain boundaries and root permission.',
      ),
    ),
    can_delete_folder: v.pipe(
      v.union([v.literal(0), v.literal(1)]),
      v.description(
        'Folder-management hint: 1 when the source folder is eligible for deletion according to the current access, read-only state, API delete permission, global folder-management rules, personal-root protection and administrative deletion protection in its subtree. DELETE /folder/delete performs the final validation, including LAPR relationships at mutation time.',
      ),
    ),
  }),
  v.metadata({ ref: 'WritableFolder' }),
)

export type WritableFolder = v.InferOutput<typeof WritableFolderSchema>

export const UserSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(v.number(), v.integer()),
      login: v.string(),
      name: v.nullable(v.string()),
      lastname: v.nullable(v.string()),
      email: v.nullable(v.string()),
      admin: v.pipe(v.number(), v.integer()),
      gestionnaire: v.pipe(v.number(), v.integer()),
      disabled: v.pipe(v.number(), v.integer()),
      last_connection_time: v.nullable(v.union([v.pipe(v.number(), v.integer()), v.string()])),
      is_ready_for_usage: v.pipe(v.number(), v.integer()),
      personal_folder: v.pipe(v.number(), v.integer()),
      auth_type: v.string(),
    }),
  ),
  v.metadata({ ref: 'User' }),
)

export type User = v.InferOutput<typeof UserSchema>

export const WebauthnCreateBodySchema = v.pipe(
  v.object({
    item_id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1)),
      v.description(
        "Existing item the passkey is attached to. It inherits the item's folder rights, restriction and recycle bin.",
      ),
    ),
    rp_id: v.pipe(
      v.string(),
      v.description(
        'Relying party id requested by the site (a domain, e.g. github.com). Must be the host of the client data origin or one of its parent domains.',
      ),
    ),
    rp_name: v.optional(v.pipe(v.string(), v.maxCodePoints(255))),
    user_handle: v.pipe(
      v.pipe(v.string(), v.regex(/^[A-Za-z0-9_-]+$/)),
      v.description('Relying party user id (1 to 64 bytes), base64url.'),
    ),
    user_name: v.optional(v.pipe(v.string(), v.maxCodePoints(255))),
    user_display_name: v.optional(v.pipe(v.string(), v.maxCodePoints(255))),
    pub_key_cred_params: v.optional(
      v.pipe(
        v.array(
          v.union([
            v.pipe(v.number(), v.integer()),
            v.partial(v.object({ type: v.string(), alg: v.pipe(v.number(), v.integer()) })),
          ]),
        ),
        v.description(
          'Algorithms accepted by the relying party, as COSE identifiers or PublicKeyCredentialParameters objects. ES256 (-7) must be among them; an empty list means the WebAuthn default.',
        ),
      ),
    ),
    client_data_json: v.pipe(
      v.pipe(v.string(), v.regex(/^[A-Za-z0-9_-]+$/)),
      v.description(
        "Client data JSON built by the extension (type webauthn.create), base64url. Its origin must be the tab's real origin, taken from the browser, never from the page.",
      ),
    ),
    user_verified: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Whether the extension verified the user (sets the UV flag).'),
    ),
    excluded_credential_ids: v.optional(
      v.pipe(
        v.pipe(
          v.array(
            v.pipe(
              v.pipe(v.string(), v.regex(/^[A-Za-z0-9_-]+$/)),
              v.description('Credential id, base64url.'),
            ),
          ),
          v.maxLength(100),
        ),
        v.description('excludeCredentials of the relying party. A match answers 409.'),
      ),
    ),
  }),
  v.metadata({ ref: 'WebauthnCreateBody' }),
)

export type WebauthnCreateBody = v.InferOutput<typeof WebauthnCreateBodySchema>

export const WebauthnCreatedCredentialSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('TeamPass identifier of the passkey'),
    ),
    item_id: v.pipe(v.number(), v.integer()),
    rp_id: v.string(),
    credential_id: v.pipe(
      v.pipe(v.string(), v.regex(/^[A-Za-z0-9_-]+$/)),
      v.description('Server-generated credential id, also the rawId of the PublicKeyCredential.'),
    ),
    user_handle: v.pipe(
      v.pipe(v.string(), v.regex(/^[A-Za-z0-9_-]+$/)),
      v.description('Relying party user id'),
    ),
    attestation_object: v.pipe(
      v.pipe(v.string(), v.regex(/^[A-Za-z0-9_-]+$/)),
      v.description('CBOR attestation object, format none.'),
    ),
    authenticator_data: v.pipe(
      v.pipe(v.string(), v.regex(/^[A-Za-z0-9_-]+$/)),
      v.description(
        'Authenticator data, for AuthenticatorAttestationResponse.getAuthenticatorData().',
      ),
    ),
    public_key: v.pipe(
      v.pipe(v.string(), v.regex(/^[A-Za-z0-9_-]+$/)),
      v.description(
        'DER SubjectPublicKeyInfo, for AuthenticatorAttestationResponse.getPublicKey().',
      ),
    ),
    public_key_algorithm: v.literal(-7),
    transports: v.array(v.string()),
  }),
  v.metadata({ ref: 'WebauthnCreatedCredential' }),
)

export type WebauthnCreatedCredential = v.InferOutput<typeof WebauthnCreatedCredentialSchema>

export const WebauthnCredentialSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        credential_id: v.pipe(
          v.pipe(v.string(), v.regex(/^[A-Za-z0-9_-]+$/)),
          v.description('Credential id'),
        ),
        rp_id: v.string(),
        rp_name: v.nullable(v.string()),
        user_handle: v.pipe(
          v.pipe(v.string(), v.regex(/^[A-Za-z0-9_-]+$/)),
          v.description('Relying party user id'),
        ),
        user_name: v.nullable(v.string()),
        user_display_name: v.nullable(v.string()),
        item_id: v.pipe(v.number(), v.integer()),
        item_label: v.string(),
        folder_id: v.pipe(v.number(), v.integer()),
        created_at: v.pipe(v.pipe(v.number(), v.integer()), v.description('Unix UTC timestamp')),
        last_used_at: v.pipe(
          v.nullable(v.pipe(v.number(), v.integer())),
          v.description('Unix UTC timestamp'),
        ),
      }),
    ),
    v.description('Passkey metadata. Key material is never returned.'),
  ),
  v.metadata({ ref: 'WebauthnCredential' }),
)

export type WebauthnCredential = v.InferOutput<typeof WebauthnCredentialSchema>

export const WebauthnAssertBodySchema = v.pipe(
  v.object({
    credential_id: v.pipe(
      v.pipe(v.string(), v.regex(/^[A-Za-z0-9_-]+$/)),
      v.description('Credential id'),
    ),
    rp_id: v.pipe(
      v.string(),
      v.description("Relying party id requested by the site. Must equal the passkey's."),
    ),
    client_data_json: v.pipe(
      v.pipe(v.string(), v.regex(/^[A-Za-z0-9_-]+$/)),
      v.description(
        'Client data JSON built by the extension (type webauthn.get), base64url. Signed as is.',
      ),
    ),
    user_verified: v.optional(v.boolean(), false),
  }),
  v.metadata({ ref: 'WebauthnAssertBody' }),
)

export type WebauthnAssertBody = v.InferOutput<typeof WebauthnAssertBodySchema>

export const WebauthnAssertionSchema = v.pipe(
  v.object({
    credential_id: v.pipe(
      v.pipe(v.string(), v.regex(/^[A-Za-z0-9_-]+$/)),
      v.description('Credential id'),
    ),
    authenticator_data: v.pipe(
      v.pipe(v.string(), v.regex(/^[A-Za-z0-9_-]+$/)),
      v.description('Authenticator data'),
    ),
    signature: v.pipe(
      v.pipe(v.string(), v.regex(/^[A-Za-z0-9_-]+$/)),
      v.description('DER ECDSA signature of authenticatorData ‖ SHA-256(clientDataJSON)'),
    ),
    user_handle: v.pipe(
      v.pipe(v.string(), v.regex(/^[A-Za-z0-9_-]+$/)),
      v.description('Relying party user id'),
    ),
  }),
  v.metadata({ ref: 'WebauthnAssertion' }),
)

export type WebauthnAssertion = v.InferOutput<typeof WebauthnAssertionSchema>

export const DevicePairingClaimSchema = v.pipe(
  v.object({
    pairing_id: v.pipe(v.string(), v.regex(/^[a-f0-9]{32}$/)),
    pairing_secret: v.pipe(v.string(), v.regex(/^[A-Za-z0-9_-]{43}$/)),
    challenge: v.pipe(v.string(), v.regex(/^[A-Za-z0-9_-]{43}$/)),
    public_key: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(2048)),
      v.description('Ephemeral RSA-3072 public PEM, exponent 65537; private keys are refused.'),
    ),
    device_label: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
  }),
  v.metadata({ ref: 'DevicePairingClaim' }),
)

export type DevicePairingClaim = v.InferOutput<typeof DevicePairingClaimSchema>

export const DevicePairingProofSchema = v.pipe(
  v.object({
    pairing_id: v.pipe(v.string(), v.regex(/^[a-f0-9]{32}$/)),
    claim_id: v.pipe(v.string(), v.regex(/^[a-f0-9]{32}$/)),
    verifier: v.pipe(v.string(), v.regex(/^[A-Za-z0-9_-]{43}$/)),
  }),
  v.metadata({ ref: 'DevicePairingProof' }),
)

export type DevicePairingProof = v.InferOutput<typeof DevicePairingProofSchema>

export const DevicePairingStateSchema = v.pipe(
  v.object({
    pairing_id: v.pipe(v.string(), v.regex(/^[a-f0-9]{32}$/)),
    state: v.picklist([
      'awaiting_scan',
      'awaiting_approval',
      'approved',
      'delivered',
      'completed',
      'rejected',
      'cancelled',
      'expired',
    ]),
    expires_at: v.pipe(v.number(), v.integer()),
    server_time: v.pipe(v.number(), v.integer()),
    poll_interval: v.literal(2),
    claim_id: v.optional(v.pipe(v.string(), v.regex(/^[a-f0-9]{32}$/))),
    comparison_code: v.optional(v.pipe(v.string(), v.regex(/^[0-9]{6}$/))),
    key_fingerprint: v.optional(v.pipe(v.string(), v.regex(/^[a-f0-9]{64}$/))),
    handoff: v.optional(
      v.object({
        version: v.literal(1),
        algorithm: v.literal('RSA-OAEP-256'),
        key_fingerprint: v.string(),
        ciphertext: v.pipe(
          v.string(),
          v.description(
            'Base64url OAEP ciphertext of the 64 ASCII PAT characters. SHA-256, MGF1-SHA256, empty label.',
          ),
        ),
        server_url: v.pipe(v.string(), v.url()),
        username: v.string(),
        delivery_until: v.pipe(v.number(), v.integer()),
        credential_id: v.pipe(v.number(), v.integer()),
        credential_expires_at: v.pipe(v.number(), v.integer()),
      }),
    ),
  }),
  v.metadata({ ref: 'DevicePairingState' }),
)

export type DevicePairingState = v.InferOutput<typeof DevicePairingStateSchema>

export const DevicePairingCapabilitiesSchema = v.pipe(
  v.object({
    type: v.literal('teampass.device-pairing'),
    version: v.literal(1),
    experimental: v.literal(true),
    algorithm: v.literal('RSA-OAEP-256'),
    key_bits: v.literal(3072),
    credential_status: v.optional(v.literal(true)),
    credential_lifetime_days: v.optional(
      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(3650)),
    ),
    ttl: v.literal(180),
    poll_interval: v.literal(2),
  }),
  v.metadata({ ref: 'DevicePairingCapabilities' }),
)

export type DevicePairingCapabilities = v.InferOutput<typeof DevicePairingCapabilitiesSchema>

export const OfflineVaultPolicySchema = v.pipe(
  v.object({
    enabled: v.pipe(
      v.boolean(),
      v.description('The administrator allows offline vaults on this instance'),
    ),
    allowed: v.pipe(
      v.boolean(),
      v.description(
        'enabled, the caller is not an administrator, and holds an allowed role. false: the client erases its copy',
      ),
    ),
    reason: v.pipe(
      v.nullable(v.picklist(['disabled', 'admin', 'role_not_allowed'])),
      v.description('Why allowed is false; null when allowed'),
    ),
    retention_days: v.object({
      max: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(365)),
        v.description('Longest time a copy may live without a successful contact'),
      ),
      default: v.pipe(v.number(), v.integer(), v.minValue(1)),
    }),
    totp_allowed: v.pipe(
      v.boolean(),
      v.description(
        'TOTP secrets may be kept in the copy. false: the client drops them before storing',
      ),
    ),
    personal_folders_allowed: v.pipe(
      v.boolean(),
      v.description('Items of personal folders may be kept in the copy'),
    ),
    min_sync_interval_minutes: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(15), v.maxValue(1440)),
      v.description('Shortest interval between two automatic synchronizations'),
    ),
  }),
  v.metadata({ ref: 'OfflineVaultPolicy' }),
)

export type OfflineVaultPolicy = v.InferOutput<typeof OfflineVaultPolicySchema>

export const SecureSendPolicySchema = v.pipe(
  v.object({
    enabled: v.pipe(
      v.boolean(),
      v.description('One-time view links and secure_send_api_enabled are both on'),
    ),
    item_send_allowed: v.pipe(
      v.boolean(),
      v.description(
        'enabled, and the caller is not an administrator (administrators have no item access)',
      ),
    ),
    note_send_allowed: v.pipe(
      v.boolean(),
      v.description(
        'enabled, and note sends are allowed by the administrator (every account, administrators included)',
      ),
    ),
    require_passphrase: v.boolean(),
    passphrase_max_bytes: v.literal(1024),
    note_max_bytes: v.pipe(
      v.literal(16000),
      v.description('Maximum size of a note, in UTF-8 bytes of its five members together'),
    ),
    days: v.object({
      max: v.pipe(v.number(), v.integer(), v.minValue(1)),
      default: v.pipe(v.number(), v.integer(), v.minValue(1)),
    }),
    views: v.object({
      max: v.pipe(v.number(), v.integer(), v.minValue(1)),
      default: v.pipe(v.number(), v.integer(), v.minValue(1)),
    }),
    public_address_available: v.pipe(
      v.boolean(),
      v.description(
        'A valid public Secure Send address is configured (public_address can be requested)',
      ),
    ),
    totp_allowed: v.pipe(
      v.boolean(),
      v.description('false for read-only accounts: include_totp is then ignored'),
    ),
    email: v.object({ allowed: v.boolean(), configured: v.boolean() }),
    sender_name_shown: v.pipe(
      v.boolean(),
      v.description("The recipient sees the sender's display name"),
    ),
  }),
  v.metadata({ ref: 'SecureSendPolicy' }),
)

export type SecureSendPolicy = v.InferOutput<typeof SecureSendPolicySchema>

export const SecureSendNoteSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        title: v.pipe(v.string(), v.description('Shown as the label')),
        secret: v.pipe(v.string(), v.description('Shown as the password')),
        note: v.pipe(v.string(), v.description('Shown as the description, line breaks kept')),
        login: v.string(),
        url: v.string(),
      }),
    ),
    v.description(
      'Content of a note send. Every member is an optional string (null = omitted); secret or note must be non-blank (else 400 empty_note). Together at most note_max_bytes UTF-8 bytes. title, login and url are trimmed.',
    ),
  ),
  v.metadata({ ref: 'SecureSendNote' }),
)

export type SecureSendNote = v.InferOutput<typeof SecureSendNoteSchema>

export const SecureSendCreateBodySchema = v.pipe(
  v.pipe(
    v.any(),
    v.description(
      'Unknown members are refused (400). A null optional member counts as omitted. An item send needs item_id and refuses note; a note send needs note and refuses item_id and include_totp.',
    ),
  ),
  v.metadata({ ref: 'SecureSendCreateBody' }),
)

export type SecureSendCreateBody = v.InferOutput<typeof SecureSendCreateBodySchema>

export const SecureSendCreatedSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Link identifier, the id of DELETE /secureSend/revoke'),
    ),
    type: v.picklist(['item', 'note']),
    url: v.pipe(
      v.pipe(v.string(), v.url()),
      v.description(
        'Bearer secret: anyone holding it (and the passphrase, if any) can open the link',
      ),
    ),
    item_id: v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.description('null for a note')),
    expires_at: v.pipe(v.pipe(v.number(), v.integer()), v.description('Unix timestamp')),
    max_views: v.pipe(v.number(), v.integer()),
    has_passphrase: v.boolean(),
    public_address: v.boolean(),
    totp_included: v.pipe(v.boolean(), v.description('Always false for a note')),
    description_truncated: v.pipe(
      v.boolean(),
      v.description(
        'The item description was shortened to fit the link storage (always false for a note)',
      ),
    ),
    email_queued: v.boolean(),
  }),
  v.metadata({ ref: 'SecureSendCreated' }),
)

export type SecureSendCreated = v.InferOutput<typeof SecureSendCreatedSchema>

export const SecureSendLinkSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Link identifier, the id of DELETE /secureSend/revoke'),
    ),
    type: v.picklist(['item', 'note']),
    item_id: v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.description('null for a note')),
    folder_id: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description('Current folder of the item; null for a note'),
    ),
    label: v.pipe(
      v.nullable(v.string()),
      v.description(
        'Current item label (HTML entities decoded: escape it when rendering); null for a note, whose title only exists inside the encrypted link',
      ),
    ),
    has_passphrase: v.boolean(),
    expires_at: v.pipe(v.pipe(v.number(), v.integer()), v.description('Unix timestamp')),
    max_views: v.pipe(v.number(), v.integer()),
    remaining_views: v.pipe(v.number(), v.integer(), v.minValue(0)),
    suspended: v.pipe(
      v.boolean(),
      v.description(
        'The link cannot be opened while a policy forbids it (note sends disabled, or a passphrase now required); it still counts and can be revoked',
      ),
    ),
    email_status: v.pipe(
      v.nullable(v.picklist(['queued', 'accepted', 'failed', 'not_sent', 'unknown'])),
      v.description(
        'Email invitation outcome; null when the link was not emailed. accepted means accepted by the mail server, not delivered',
      ),
    ),
  }),
  v.metadata({ ref: 'SecureSendLink' }),
)

export type SecureSendLink = v.InferOutput<typeof SecureSendLinkSchema>

export const SecureSendRevokedSchema = v.pipe(
  v.object({
    id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Identifier of the revoked link')),
  }),
  v.metadata({ ref: 'SecureSendRevoked' }),
)

export type SecureSendRevoked = v.InferOutput<typeof SecureSendRevokedSchema>

export const SecureSendProblemSchema = v.pipe(
  v.intersect([
    ProblemSchema,
    v.partial(
      v.object({
        reason: v.pipe(
          v.picklist([
            'secure_send_disabled',
            'invalid_payload',
            'invalid_email',
            'empty_note',
            'not_found',
            'not_allowed',
            'email_not_allowed',
            'notes_not_allowed',
            'passphrase_required',
            'cannot_decrypt',
            'totp_unusable',
            'email_requires_https',
            'email_rate_limited',
            'email_not_configured',
            'invalid_public_url',
            'server_error',
          ]),
          v.description('Stable machine-readable cause; map it, not the detail text'),
        ),
      }),
    ),
  ]),
  v.metadata({ ref: 'SecureSendProblem' }),
)

export type SecureSendProblem = v.InferOutput<typeof SecureSendProblemSchema>

export const LimitParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)$/),
    v.metadata({ type: 'integer', minimum: 0, maximum: 500 }),
    v.transform((input) => Number(input)),
    v.number(),
    v.safeInteger(),
    v.minValue(0),
    v.maxValue(500),
  ),
)
export const OffsetParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)$/),
    v.metadata({ type: 'integer', minimum: 0 }),
    v.transform((input) => Number(input)),
    v.number(),
    v.safeInteger(),
    v.minValue(0),
  ),
)
export const IdempotencyKeyParamsSchema = resolver(
  v.pipe(v.string(), v.regex(/^[!-~]+$/), v.minCodePoints(1), v.maxCodePoints(128)),
)

export const XTotalCountHeaderSchema = resolver(v.pipe(v.number(), v.integer()))
export const IdempotencyReplayedHeaderSchema = resolver(v.literal('true'))

export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' }

export const JwtTokenResponse = {
  description: 'Authentication succeeded',
  content: {
    'application/json': {
      schema: resolver(
        v.object({
          token: v.string(),
          teampass_version: v.pipe(
            v.pipe(v.string(), v.regex(/^\d+\.\d+\.\d+\.\d+$/)),
            v.description(
              'Complete TeamPass server release version returned in the response body, outside the JWT.',
            ),
            v.metadata({ examples: ['3.2.1.2'] }),
          ),
          teampass_version_major: v.pipe(
            v.pipe(v.string(), v.regex(/^\d+\.\d+\.\d+$/)),
            v.description(
              'Base TeamPass server version (major.minor.patch) returned in the response body.',
            ),
            v.metadata({ examples: ['3.2.1'] }),
          ),
          teampass_version_minor: v.pipe(
            v.pipe(v.string(), v.regex(/^\d+$/)),
            v.description(
              'Final TeamPass release revision component returned in the response body.',
            ),
            v.metadata({ examples: ['2'] }),
          ),
        }),
      ),
    },
  },
}
export const ExtensionSettingsResponse = {
  description: 'Browser extension connection settings',
  content: {
    'application/json': {
      schema: resolver(
        v.object({
          extension_fqdn: v.string(),
          extension_key: v.string(),
          extension_url: v.string(),
          teampass_version: v.pipe(
            v.pipe(v.string(), v.regex(/^\d+\.\d+\.\d+\.\d+$/)),
            v.description(
              'Complete TeamPass server release version, refreshed independently of authentication.',
            ),
            v.metadata({ examples: ['3.2.1.2'] }),
          ),
          teampass_version_major: v.pipe(
            v.pipe(v.string(), v.regex(/^\d+\.\d+\.\d+$/)),
            v.description('Base TeamPass server version (major.minor.patch).'),
            v.metadata({ examples: ['3.2.1'] }),
          ),
          teampass_version_minor: v.pipe(
            v.pipe(v.string(), v.regex(/^\d+$/)),
            v.description('Final TeamPass release revision component.'),
            v.metadata({ examples: ['2'] }),
          ),
        }),
      ),
    },
  },
}
export const BadRequestResponse = {
  description: 'Missing or invalid parameters',
  content: { 'application/problem+json': { schema: resolver(ProblemSchema) } },
}
export const UnauthorizedResponse = {
  description: 'Missing, invalid or expired credentials/token',
  content: { 'application/problem+json': { schema: resolver(ProblemSchema) } },
}
export const ForbiddenResponse = {
  description: 'Permission denied',
  content: { 'application/problem+json': { schema: resolver(ProblemSchema) } },
}
export const NotFoundResponse = {
  description: 'Resource not found',
  content: { 'application/problem+json': { schema: resolver(ProblemSchema) } },
}
export const MethodNotAllowedResponse = {
  description: 'HTTP method not supported for this endpoint (Allow header lists supported methods)',
  headers: { Allow: { schema: resolver(v.string()) } },
  content: { 'application/problem+json': { schema: resolver(ProblemSchema) } },
}
export const ConflictResponse = {
  description: 'The resource changed while the request was being processed',
  content: { 'application/problem+json': { schema: resolver(ProblemSchema) } },
}
export const UnprocessableEntityResponse = {
  description: 'Validation failed',
  content: { 'application/problem+json': { schema: resolver(ProblemSchema) } },
}
export const InternalErrorResponse = {
  description: 'Internal server error',
  content: { 'application/problem+json': { schema: resolver(ProblemSchema) } },
}
export const ApiDisabledResponse = {
  description: 'API disabled in TeamPass settings',
  content: { 'application/problem+json': { schema: resolver(ProblemSchema) } },
}
export const RateLimitedResponse = {
  description: 'Rate limit exceeded (api_rate_limit_per_minute, per user and per IP)',
  headers: {
    'Retry-After': {
      description: 'Seconds to wait before retrying',
      schema: resolver(v.pipe(v.number(), v.integer())),
    },
  },
  content: { 'application/problem+json': { schema: resolver(ProblemSchema) } },
}
export const HttpsRequiredResponse = {
  description:
    'Request rejected because api_require_https is enabled and the request was sent over plain HTTP',
  content: { 'application/problem+json': { schema: resolver(ProblemSchema) } },
}
