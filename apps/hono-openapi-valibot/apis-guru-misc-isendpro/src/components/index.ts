import * as v from 'valibot'

export const ComptageReponseEtatEtatSchema = v.pipe(
  v.partial(
    v.object({
      nb_caractere: v.pipe(v.string(), v.description('nombre de caractères')),
      nb_sms: v.pipe(v.string(), v.description('nombre de sms nécessaires')),
      tel: v.pipe(v.string(), v.description('numéro de téléphone')),
    }),
  ),
  v.metadata({ ref: 'ComptageReponse_etat_etat' }),
)

export type ComptageReponseEtatEtat = v.InferOutput<typeof ComptageReponseEtatEtatSchema>

export const ComptageReponseEtatSchema = v.pipe(
  v.partial(v.object({ etat: v.array(ComptageReponseEtatEtatSchema) })),
  v.metadata({ ref: 'ComptageReponse_etat' }),
)

export type ComptageReponseEtat = v.InferOutput<typeof ComptageReponseEtatSchema>

export const ComptageReponseSchema = v.pipe(
  v.partial(v.object({ etat: ComptageReponseEtatSchema })),
  v.metadata({ ref: 'ComptageReponse' }),
)

export type ComptageReponse = v.InferOutput<typeof ComptageReponseSchema>

export const ComptageRequestSchema = v.pipe(
  v.pipe(
    v.object({
      comptage: v.optional(v.literal('1'), '1'),
      date_envoi: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "Date d'envoi au format YYYY-MM-DD hh:mm . Ce paramètre est optionnel, si il est omis l'envoi est réalisé immédiatement.",
          ),
        ),
      ),
      emetteur: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "- L'emetteur doit être une chaîne alphanumérique comprise entre 4 et 11 caractères.\n\n- Les caractères acceptés sont les chiffres entre 0 et 9, les lettres entre A et Z et l’espace.\n\n- Il ne peut pas comporter uniquement des chiffres. \n\n- Pour la modification de l'émetteur et dans le cadre de campagnes commerciales, les opérateurs imposent contractuellement d'ajouter en fin de message le texte \"STOP XXXXX\". De ce fait, le message envoyé ne pourra excéder une longueur de 148 caractères au lieu des 160 caractères, le « STOP » étant rajouté automatiquement.\n",
          ),
        ),
      ),
      gmt_zone: v.optional(
        v.pipe(
          v.picklist([
            'Pacific/Midway',
            'America/Adak',
            'Etc/GMT+10',
            'Pacific/Marquesas',
            'Pacific/Gambier',
            'America/Anchorage',
            'America/Ensenada',
            'Etc/GMT+8',
            'America/Los_Angeles',
            'America/Denver',
            'America/Chihuahua',
            'America/Dawson_Creek',
            'America/Belize',
            'America/Cancun',
            'Chile/EasterIsland',
            'America/Chicago',
            'America/New_York',
            'America/Havana',
            'America/Bogota',
            'America/Caracas',
            'America/Santiago',
            'America/La_Paz',
            'Atlantic/Stanley',
            'America/Campo_Grande',
            'America/Goose_Bay',
            'America/Glace_Bay',
            'America/St_Johns',
            'America/Araguaina',
            'America/Montevideo',
            'America/Miquelon',
            'America/Godthab',
            'America/Argentina/Buenos_Aires',
            'America/Sao_Paulo',
            'America/Noronha',
            'Atlantic/Cape_Verde',
            'Atlantic/Azores',
            'Europe/Belfast',
            'Europe/Dublin',
            'Europe/Lisbon',
            'Europe/London',
            'Africa/Abidjan',
            'Europe/Amsterdam',
            'Europe/Belgrade',
            'Europe/Brussels',
            'Africa/Algiers',
            'Africa/Windhoek',
            'Asia/Beirut',
            'Africa/Cairo',
            'Asia/Gaza',
            'Africa/Blantyre',
            'Asia/Jerusalem',
            'Europe/Minsk',
            'Asia/Damascus',
            'Europe/Moscow',
            'Africa/Addis_Ababa',
            'Asia/Tehran',
            'Asia/Dubai',
            'Asia/Yerevan',
            'Asia/Kabul',
            'Asia/Yekaterinburg',
            'Asia/Tashkent',
            'Asia/Kolkata',
            'Asia/Katmandu',
            'Asia/Dhaka',
            'Asia/Novosibirsk',
            'Asia/Rangoon',
            'Asia/Bangkok',
            'Asia/Krasnoyarsk',
            'Asia/Hong_Kong',
            'Asia/Irkutsk',
            'Australia/Perth',
            'Australia/Eucla',
            'Asia/Tokyo',
            'Asia/Seoul',
            'Asia/Yakutsk',
            'Australia/Adelaide',
            'Australia/Darwin',
            'Australia/Brisbane',
            'Australia/Hobart',
            'Asia/Vladivostok',
            'Australia/Lord_Howe',
            'Etc/GMT-11',
            'Asia/Magadan',
            'Pacific/Norfolk',
            'Asia/Anadyr',
            'Pacific/Auckland',
            'Etc/GMT-12',
            'Pacific/Chatham',
            'Pacific/Tongatapu',
            'Pacific/Kiritimati',
          ]),
          v.description("Fuseau horaire de la date d'envoi"),
        ),
      ),
      keyid: v.pipe(v.string(), v.description('Clé API')),
      nostop: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Si le message n’est pas à but commercial, vous pouvez faire une demande pour retirer l’obligation du STOP. Une fois votre demande validée par nos services, vous pourrez supprimer la mention STOP SMS en ajoutant nostop = "1"',
          ),
        ),
      ),
      num: v.pipe(
        v.string(),
        v.description(
          'Numero de téléphone au format national (exemple 0680010203) ou international (example 33680010203)',
        ),
      ),
      numAzur: v.optional(v.literal('1')),
      sms: v.pipe(
        v.string(),
        v.description(
          "Message à envoyer aux destinataires. Le message doit être encodé au format utf-8 et ne contenir que des caractères existant dans l'alphabet GSM. Il est également possible d'envoyer (à l'étranger uniquement) des SMS en UCS-2, cf paramètre ucs2 pour plus de détails.",
        ),
      ),
      smslong: v.pipe(
        v.optional(v.literal('999'), '999'),
        v.description(
          'Le SMS long permet de dépasser la limite de 160 caractères en envoyant un message constitué\nde plusieurs SMS.\nIl est possible d’envoyer jusqu’à 6 SMS concaténés pour une longueur totale maximale de 918\ncaractères par message.\nPour des raisons technique, la limite par SMS concaténé étant de 153 caractères.\nEn cas de modification de l’émetteur, il faut considérer l’ajout automatique de 12 caractères\ndu « STOP SMS ».\nPour envoyer un smslong, il faut ajouter le paramètre smslong aux appels. La valeur de SMS doit être le nombre maximum de sms concaténé autorisé.   Pour ne pas avoir ce message d’erreur et obtenir un calcul dynamique du nombre de SMS alors il faut renseigner smslong = "999"\n',
        ),
      ),
      tracker: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Le tracker doit être une chaine alphanumérique de moins de 50 caractères. Ce tracker sera ensuite renvoyé en paramètre des urls pour les retours des accusés de réception. ',
          ),
        ),
      ),
      ucs2: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Il est également possible d’envoyer des SMS en alphabet non latin (russe, chinois, arabe, etc) sur\nles numéros hors France métropolitaine.\nPour ce faire, la requête devrait être encodée au format UTF-8 et contenir l’argument ucs2 = "1"\nDu fait de contraintes techniques, 1 SMS unique ne pourra pas dépasser 70 caractères (au lieu\ndes 160 usuels) et dans le cas de SMS long, chaque sms ne pourra dépasser 67 caractères.\n',
          ),
        ),
      ),
    }),
    v.metadata({
      examples: [
        {
          comptage: '1',
          emetteur: 'iSendPro',
          keyid: 'VOTRE_KEYID',
          num: '0600123456',
          sms: 'Bonjour! Bienvenue sur iSendPro!',
        },
      ],
    }),
  ),
  v.metadata({ ref: 'ComptageRequest' }),
)

export type ComptageRequest = v.InferOutput<typeof ComptageRequestSchema>

export const CreditResponseEtatSchema = v.pipe(
  v.partial(
    v.object({
      credit: v.pipe(v.number(), v.description('Montant du crédit restant')),
      quantite: v.pipe(
        v.string(),
        v.description('Equivalence du crédit en nombre de SMS vers la France Métropolitaine.'),
      ),
    }),
  ),
  v.metadata({ ref: 'CreditResponse_etat' }),
)

export type CreditResponseEtat = v.InferOutput<typeof CreditResponseEtatSchema>

export const CreditResponseSchema = v.pipe(
  v.partial(v.object({ etat: CreditResponseEtatSchema })),
  v.metadata({ ref: 'CreditResponse' }),
)

export type CreditResponse = v.InferOutput<typeof CreditResponseSchema>

export const ErreurEtatEtatSchema = v.pipe(
  v.partial(
    v.object({
      code: v.pipe(
        v.string(),
        v.description(
          'Code retour. Voir "tableau des code retour" dans l\'annexe de la documentation',
        ),
      ),
      message: v.pipe(v.string(), v.description('Libellé associé au code de retour')),
    }),
  ),
  v.metadata({ ref: 'Erreur_etat_etat' }),
)

export type ErreurEtatEtat = v.InferOutput<typeof ErreurEtatEtatSchema>

export const ErreurEtatSchema = v.pipe(
  v.partial(v.object({ etat: v.array(ErreurEtatEtatSchema) })),
  v.metadata({ ref: 'Erreur_etat' }),
)

export type ErreurEtat = v.InferOutput<typeof ErreurEtatSchema>

export const ErreurSchema = v.pipe(
  v.partial(v.object({ etat: ErreurEtatSchema })),
  v.metadata({ ref: 'Erreur' }),
)

export type Erreur = v.InferOutput<typeof ErreurSchema>

export const HLRReponseEtatEtatSchema = v.pipe(
  v.object({
    operateur: v.pipe(v.string(), v.description('Opérateur associé (si numéro valide)')),
    tel: v.pipe(v.string(), v.description('Numero de téléphone concerné')),
  }),
  v.metadata({ ref: 'HLRReponse_etat_etat' }),
)

export type HLRReponseEtatEtat = v.InferOutput<typeof HLRReponseEtatEtatSchema>

export const HLRReponseEtatSchema = v.pipe(
  v.object({ etat: v.pipe(v.array(HLRReponseEtatEtatSchema), v.description('liste des retours')) }),
  v.metadata({ ref: 'HLRReponse_etat' }),
)

export type HLRReponseEtat = v.InferOutput<typeof HLRReponseEtatSchema>

export const HLRReponseSchema = v.pipe(
  v.partial(v.object({ etat: HLRReponseEtatSchema })),
  v.metadata({ ref: 'HLRReponse' }),
)

export type HLRReponse = v.InferOutput<typeof HLRReponseSchema>

export const HLRrequestSchema = v.pipe(
  v.pipe(
    v.object({
      getHLR: v.pipe(v.optional(v.literal('1'), '1'), v.description('Doit valoir "1"')),
      keyid: v.pipe(v.string(), v.description('Clé API')),
      num: v.pipe(
        v.array(
          v.pipe(v.string(), v.description('numéro au format national français ou international')),
        ),
        v.description('liste de numéros de téléphone'),
      ),
    }),
    v.metadata({
      examples: [{ getHLR: '1', keyid: 'VOTRE_KEYID', num: ['06123456789', '06345687899'] }],
    }),
  ),
  v.metadata({ ref: 'HLRrequest' }),
)

export type HLRrequest = v.InferOutput<typeof HLRrequestSchema>

export const LISTENOIREReponseEtatEtatSchema = v.pipe(
  v.object({
    listeNoire: v.pipe(v.string(), v.description('Doit valoir "OK"')),
    tel: v.pipe(
      v.string(),
      v.description(
        'Numéro de téléphone à placer en liste noire. Format national Français ou international.',
      ),
    ),
  }),
  v.metadata({ ref: 'LISTENOIREReponse_etat_etat' }),
)

export type LISTENOIREReponseEtatEtat = v.InferOutput<typeof LISTENOIREReponseEtatEtatSchema>

export const LISTENOIREReponseEtatSchema = v.pipe(
  v.object({ etat: v.array(LISTENOIREReponseEtatEtatSchema) }),
  v.metadata({ ref: 'LISTENOIREReponse_etat' }),
)

export type LISTENOIREReponseEtat = v.InferOutput<typeof LISTENOIREReponseEtatSchema>

export const LISTENOIREReponseSchema = v.pipe(
  v.partial(v.object({ etat: LISTENOIREReponseEtatSchema })),
  v.metadata({ ref: 'LISTENOIREReponse' }),
)

export type LISTENOIREReponse = v.InferOutput<typeof LISTENOIREReponseSchema>

export const REPERTOIREcreatereponseEtatEtatSchema = v.pipe(
  v.object({
    code: v.pipe(
      v.string(),
      v.description(
        'Code retour. Voir "tableau des code retour" dans l\'annexe de la documentation',
      ),
    ),
    message: v.optional(v.pipe(v.string(), v.description('Libellé associé au code retour.'))),
    repertoireId: v.optional(v.pipe(v.string(), v.description('repertoireId du repertoire crée.'))),
  }),
  v.metadata({ ref: 'REPERTOIREcreatereponse_etat_etat' }),
)

export type REPERTOIREcreatereponseEtatEtat = v.InferOutput<
  typeof REPERTOIREcreatereponseEtatEtatSchema
>

export const REPERTOIREcreatereponseEtatSchema = v.pipe(
  v.partial(v.object({ etat: v.array(REPERTOIREcreatereponseEtatEtatSchema) })),
  v.metadata({ ref: 'REPERTOIREcreatereponse_etat' }),
)

export type REPERTOIREcreatereponseEtat = v.InferOutput<typeof REPERTOIREcreatereponseEtatSchema>

export const REPERTOIREcreatereponseSchema = v.pipe(
  v.partial(v.object({ etat: REPERTOIREcreatereponseEtatSchema })),
  v.metadata({ ref: 'REPERTOIREcreatereponse' }),
)

export type REPERTOIREcreatereponse = v.InferOutput<typeof REPERTOIREcreatereponseSchema>

export const REPERTOIREcreaterequestSchema = v.pipe(
  v.pipe(
    v.object({
      keyid: v.pipe(v.string(), v.description('Clé API')),
      repertoireEdit: v.pipe(
        v.optional(v.literal('create'), 'create'),
        v.description('Action à réaliser doit valoir "create" ici.'),
      ),
      repertoireNom: v.pipe(v.string(), v.description('Nom du répertoire (libellé) à créer')),
    }),
    v.metadata({
      examples: [
        { keyid: 'VOTRE_KEYID', repertoireEdit: 'create', repertoireNom: 'Repertoire de test' },
      ],
    }),
  ),
  v.metadata({ ref: 'REPERTOIREcreaterequest' }),
)

export type REPERTOIREcreaterequest = v.InferOutput<typeof REPERTOIREcreaterequestSchema>

export const REPERTOIREmodifreponseEtatEtatSchema = v.pipe(
  v.pipe(
    v.object({
      code: v.pipe(
        v.string(),
        v.description(
          'Code retour. Voir "tableau des code retour" dans l\'annexe de la documentation',
        ),
      ),
      message: v.optional(v.pipe(v.string(), v.description('Libellé associé au code retour.'))),
      repertoireId: v.optional(
        v.pipe(v.string(), v.description("repertoireId passé en argument lors de l'appel")),
      ),
      tel: v.optional(v.pipe(v.string(), v.description('Numéro de téléphone'))),
    }),
    v.description('Tableau de code retour. Si succès, un code retour distinct par numéro soumis.'),
  ),
  v.metadata({ ref: 'REPERTOIREmodifreponse_etat_etat' }),
)

export type REPERTOIREmodifreponseEtatEtat = v.InferOutput<
  typeof REPERTOIREmodifreponseEtatEtatSchema
>

export const REPERTOIREmodifreponseEtatSchema = v.pipe(
  v.partial(v.object({ etat: v.array(REPERTOIREmodifreponseEtatEtatSchema) })),
  v.metadata({ ref: 'REPERTOIREmodifreponse_etat' }),
)

export type REPERTOIREmodifreponseEtat = v.InferOutput<typeof REPERTOIREmodifreponseEtatSchema>

export const REPERTOIREmodifreponseSchema = v.pipe(
  v.partial(v.object({ etat: REPERTOIREmodifreponseEtatSchema })),
  v.metadata({ ref: 'REPERTOIREmodifreponse' }),
)

export type REPERTOIREmodifreponse = v.InferOutput<typeof REPERTOIREmodifreponseSchema>

export const REPERTOIREmodifrequestSchema = v.pipe(
  v.pipe(
    v.object({
      champ1: v.optional(
        v.pipe(
          v.array(v.pipe(v.string(), v.description('Nom des contacts'))),
          v.description('Noms des contact'),
        ),
      ),
      champ10: v.optional(
        v.pipe(
          v.array(v.pipe(v.string(), v.description('Champ I'))),
          v.description('Champs I des contacts'),
        ),
      ),
      champ11: v.optional(
        v.pipe(
          v.array(v.pipe(v.string(), v.description('Champ J'))),
          v.description('Champs J des contacts'),
        ),
      ),
      champ12: v.optional(
        v.pipe(
          v.array(v.pipe(v.string(), v.description('Champ K'))),
          v.description('Champs K des contacts'),
        ),
      ),
      champ13: v.optional(
        v.pipe(
          v.array(v.pipe(v.string(), v.description('Champ L'))),
          v.description('Champs L des contacts'),
        ),
      ),
      champ14: v.optional(
        v.pipe(
          v.array(v.pipe(v.string(), v.description('Champ M'))),
          v.description('Champs M des contacts'),
        ),
      ),
      champ15: v.optional(
        v.pipe(
          v.array(v.pipe(v.string(), v.description('Champ N'))),
          v.description('Champs N des contacts'),
        ),
      ),
      champ16: v.optional(
        v.pipe(
          v.array(v.pipe(v.string(), v.description('Champ O'))),
          v.description('Champs O des contacts'),
        ),
      ),
      champ17: v.optional(
        v.pipe(
          v.array(v.pipe(v.string(), v.description('Champ P'))),
          v.description('Champs P des contacts'),
        ),
      ),
      champ18: v.optional(
        v.pipe(
          v.array(v.pipe(v.string(), v.description('Champ Q'))),
          v.description('Champs Q des contacts'),
        ),
      ),
      champ19: v.optional(
        v.pipe(
          v.array(v.pipe(v.string(), v.description('Champ R'))),
          v.description('Champs R des contacts'),
        ),
      ),
      champ2: v.optional(
        v.pipe(
          v.array(v.pipe(v.string(), v.description('Champ A'))),
          v.description('Champs A des contacts'),
        ),
      ),
      champ20: v.optional(
        v.pipe(
          v.array(v.pipe(v.string(), v.description('Champ S'))),
          v.description('Champs S des contacts'),
        ),
      ),
      champ21: v.optional(
        v.pipe(
          v.array(v.pipe(v.string(), v.description('Champ T'))),
          v.description('Champs T des contacts'),
        ),
      ),
      champ22: v.optional(
        v.pipe(
          v.array(v.pipe(v.string(), v.description('Champ U'))),
          v.description('Champs U des contacts'),
        ),
      ),
      champ23: v.optional(
        v.pipe(
          v.array(v.pipe(v.string(), v.description('Champ V'))),
          v.description('Champs V des contacts'),
        ),
      ),
      champ24: v.optional(
        v.pipe(
          v.array(v.pipe(v.string(), v.description('Champ W'))),
          v.description('Champs W des contacts'),
        ),
      ),
      champ25: v.optional(
        v.pipe(
          v.array(v.pipe(v.string(), v.description('Champ X'))),
          v.description('Champs X des contacts'),
        ),
      ),
      champ26: v.optional(
        v.pipe(
          v.array(v.pipe(v.string(), v.description('Champ Y'))),
          v.description('Champs Y des contacts'),
        ),
      ),
      champ27: v.optional(
        v.pipe(
          v.array(v.pipe(v.string(), v.description('Champ Z'))),
          v.description('Champs Z des contacts'),
        ),
      ),
      champ3: v.optional(
        v.pipe(
          v.array(v.pipe(v.string(), v.description('Champ B'))),
          v.description('Champs B des contacts'),
        ),
      ),
      champ4: v.optional(
        v.pipe(
          v.array(v.pipe(v.string(), v.description('Champ C'))),
          v.description('Champs C des contacts'),
        ),
      ),
      champ5: v.optional(
        v.pipe(
          v.array(v.pipe(v.string(), v.description('Champ D'))),
          v.description('Champs D des contacts'),
        ),
      ),
      champ6: v.optional(
        v.pipe(
          v.array(v.pipe(v.string(), v.description('Champ E'))),
          v.description('Champs E des contacts'),
        ),
      ),
      champ7: v.optional(
        v.pipe(
          v.array(v.pipe(v.string(), v.description('Champ F'))),
          v.description('Champs F des contacts'),
        ),
      ),
      champ8: v.optional(
        v.pipe(
          v.array(v.pipe(v.string(), v.description('Champ G'))),
          v.description('Champs G des contacts'),
        ),
      ),
      champ9: v.optional(
        v.pipe(
          v.array(v.pipe(v.string(), v.description('Champ H'))),
          v.description('Champs H des contacts'),
        ),
      ),
      keyid: v.pipe(v.string(), v.description('Clé API')),
      num: v.pipe(
        v.array(
          v.pipe(
            v.string(),
            v.description('Numéro de téléphone au format national ou international'),
          ),
        ),
        v.description('liste des numéros des téléphone à ajouter ou supprimer'),
      ),
      repertoireEdit: v.pipe(
        v.picklist(['add', 'del']),
        v.description(
          'action à réaliser, "add" pour l\'ajout de numéros, "del" pour la suppression de numéros',
        ),
      ),
      repertoireId: v.pipe(v.string(), v.description('repertoireId du répertoire cible')),
    }),
    v.metadata({
      examples: [
        {
          keyid: 'VOTRE_KEYID',
          num: ['06123456789', '07123456789'],
          repertoireEdit: 'add',
          repertoireId: 'VOTRE_REPERTOIRE_ID',
        },
      ],
    }),
  ),
  v.metadata({ ref: 'REPERTOIREmodifrequest' }),
)

export type REPERTOIREmodifrequest = v.InferOutput<typeof REPERTOIREmodifrequestSchema>

export const SMSReponseEtatEtatSchema = v.pipe(
  v.partial(
    v.object({
      code: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Code retour. Voir "tableau des code retour" dans l\'annexe de la documentation',
        ),
      ),
      message: v.pipe(v.string(), v.description('Libellé associé au code de retour')),
      smslong: v.pipe(v.string(), v.description('Nombre de SMS longs facturés')),
      tel: v.pipe(v.string(), v.description('Numero de téléphone concerné')),
    }),
  ),
  v.metadata({ ref: 'SMSReponse_etat_etat' }),
)

export type SMSReponseEtatEtat = v.InferOutput<typeof SMSReponseEtatEtatSchema>

export const SMSReponseEtatSchema = v.pipe(
  v.partial(v.object({ etat: v.array(SMSReponseEtatEtatSchema) })),
  v.metadata({ ref: 'SMSReponse_etat' }),
)

export type SMSReponseEtat = v.InferOutput<typeof SMSReponseEtatSchema>

export const SMSReponseSchema = v.pipe(
  v.partial(v.object({ etat: SMSReponseEtatSchema })),
  v.metadata({ ref: 'SMSReponse' }),
)

export type SMSReponse = v.InferOutput<typeof SMSReponseSchema>

export const SMSRequestSchema = v.pipe(
  v.pipe(
    v.object({
      date_envoi: v.optional(
        v.pipe(
          v.string(),
          v.description("Paramètre optionnel, date d'envoi au format YYYY-MM-DD hh:mm"),
        ),
      ),
      emetteur: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "L'emetteur doit être une chaîne alphanumérique comprise entre 4 et 11 caractères. Les caractères acceptés sont les chiffres entre 0 et 9, les lettres entre A et Z et l’espace. Il ne peut pas comporter uniquement des chiffres. Pour la modification de l’émetteur et dans le cadre de campagnes commerciales, les opérateurs imposent contractuellement d’ajouter en fin de message le texte suivant : STOP XXXXX De ce fait, le message envoyé ne pourra excéder une longueur de 148 caractères au lieu des 160 caractères, le « STOP » étant rajouté automatiquement.",
          ),
        ),
      ),
      gmt_zone: v.optional(
        v.pipe(
          v.picklist([
            'Pacific/Midway',
            'America/Adak',
            'Etc/GMT+10',
            'Pacific/Marquesas',
            'Pacific/Gambier',
            'America/Anchorage',
            'America/Ensenada',
            'Etc/GMT+8',
            'America/Los_Angeles',
            'America/Denver',
            'America/Chihuahua',
            'America/Dawson_Creek',
            'America/Belize',
            'America/Cancun',
            'Chile/EasterIsland',
            'America/Chicago',
            'America/New_York',
            'America/Havana',
            'America/Bogota',
            'America/Caracas',
            'America/Santiago',
            'America/La_Paz',
            'Atlantic/Stanley',
            'America/Campo_Grande',
            'America/Goose_Bay',
            'America/Glace_Bay',
            'America/St_Johns',
            'America/Araguaina',
            'America/Montevideo',
            'America/Miquelon',
            'America/Godthab',
            'America/Argentina/Buenos_Aires',
            'America/Sao_Paulo',
            'America/Noronha',
            'Atlantic/Cape_Verde',
            'Atlantic/Azores',
            'Europe/Belfast',
            'Europe/Dublin',
            'Europe/Lisbon',
            'Europe/London',
            'Africa/Abidjan',
            'Europe/Amsterdam',
            'Europe/Belgrade',
            'Europe/Brussels',
            'Africa/Algiers',
            'Africa/Windhoek',
            'Asia/Beirut',
            'Africa/Cairo',
            'Asia/Gaza',
            'Africa/Blantyre',
            'Asia/Jerusalem',
            'Europe/Minsk',
            'Asia/Damascus',
            'Europe/Moscow',
            'Africa/Addis_Ababa',
            'Asia/Tehran',
            'Asia/Dubai',
            'Asia/Yerevan',
            'Asia/Kabul',
            'Asia/Yekaterinburg',
            'Asia/Tashkent',
            'Asia/Kolkata',
            'Asia/Katmandu',
            'Asia/Dhaka',
            'Asia/Novosibirsk',
            'Asia/Rangoon',
            'Asia/Bangkok',
            'Asia/Krasnoyarsk',
            'Asia/Hong_Kong',
            'Asia/Irkutsk',
            'Australia/Perth',
            'Australia/Eucla',
            'Asia/Tokyo',
            'Asia/Seoul',
            'Asia/Yakutsk',
            'Australia/Adelaide',
            'Australia/Darwin',
            'Australia/Brisbane',
            'Australia/Hobart',
            'Asia/Vladivostok',
            'Australia/Lord_Howe',
            'Etc/GMT-11',
            'Asia/Magadan',
            'Pacific/Norfolk',
            'Asia/Anadyr',
            'Pacific/Auckland',
            'Etc/GMT-12',
            'Pacific/Chatham',
            'Pacific/Tongatapu',
            'Pacific/Kiritimati',
          ]),
          v.description("Fuseau horaire de la date d'envoi"),
        ),
      ),
      keyid: v.pipe(v.string(), v.description('Clé API')),
      nostop: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Si le message n’est pas à but commercial, vous pouvez faire une demande pour retirer l’obligation du STOP. Une fois votre demande validée par nos services, vous pourrez supprimer la mention STOP SMS en ajoutant nostop = "1"',
          ),
        ),
      ),
      num: v.array(
        v.pipe(
          v.string(),
          v.description(
            'Numeros de téléphone au format national (exemple 0680010203) ou international (example 33680010203)',
          ),
        ),
      ),
      numAzur: v.optional(v.literal('1')),
      repertoireId: v.optional(v.pipe(v.string(), v.description('Id du repertoire'))),
      sms: v.array(
        v.pipe(
          v.string(),
          v.description(
            'Message à envoyer aux destinataires. Il peut y avoir un seul message ou 1 message par destintaire différent.',
          ),
        ),
      ),
      smslong: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Le SMS long permet de dépasser la limite de 160 caractères en envoyant un message constitué de plusieurs SMS. Il est possible d’envoyer jusqu’à 6 SMS concaténés pour une longueur totale maximale de 918 caractères par message. Pour des raisons technique, la limite par SMS concaténé étant de 153 caractères. En cas de modification de l’émetteur, il faut considérer l’ajout automatique de 12 caractères du « STOP SMS ». Pour envoyer un smslong, il faut ajouter le paramètre smslong aux appels. La valeur de SMS doit être le nombre maximum de sms concaténé autorisé.   Pour ne pas avoir ce message d’erreur et obtenir un calcul dynamique du nombre de SMS alors il faut renseigner smslong = "999" ',
          ),
        ),
      ),
      tracker: v.optional(
        v.array(
          v.pipe(
            v.string(),
            v.description(
              'Le tracker doit être une chaine alphanumérique de moins de 50 caractères. Ce tracker sera ensuite renvoyé en paramètre des urls pour les retours des accusés de réception. ',
            ),
          ),
        ),
      ),
      ucs2: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Il est également possible d’envoyer des SMS en alphabet non latin (russe, chinois, arabe, etc) sur les numéros hors France métropolitaine. Pour ce faire, la requête devrait être encodée au format UTF-8 et contenir l’argument ucs2 = "1" Du fait de contraintes techniques, 1 SMS unique ne pourra pas dépasser 70 caractères (au lieu des 160 usuels) et dans le cas de SMS long, chaque sms ne pourra dépasser 67 caractères.',
          ),
        ),
      ),
    }),
    v.metadata({
      examples: [
        {
          emetteur: 'iSendPro',
          keyid: 'VOTRE_KEYID',
          num: ['0600123456', '0612345678'],
          sms: 'Bonjour! Bienvenue sur iSendPro!',
        },
      ],
    }),
  ),
  v.metadata({ ref: 'SMSRequest' }),
)

export type SMSRequest = v.InferOutput<typeof SMSRequestSchema>

export const ShortlinkRequestSchema = v.pipe(
  v.object({ keyid: v.string(), shortlink: v.string() }),
  v.metadata({ ref: 'ShortlinkRequest' }),
)

export type ShortlinkRequest = v.InferOutput<typeof ShortlinkRequestSchema>

export const ShortlinkResponseSchema = v.pipe(
  v.partial(
    v.object({
      etat: v.partial(
        v.object({
          etat: v.array(
            v.partial(v.object({ code: v.number(), message: v.string(), shortlink: v.string() })),
          ),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'ShortlinkResponse' }),
)

export type ShortlinkResponse = v.InferOutput<typeof ShortlinkResponseSchema>

export const SmsUniqueRequestSchema = v.pipe(
  v.pipe(
    v.object({
      date_envoi: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "Date d'envoi au format YYYY-MM-DD hh:mm . Ce paramètre est optionnel, si il est omis l'envoi est réalisé immédiatement.",
          ),
        ),
      ),
      emetteur: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "- L'emetteur doit être une chaîne alphanumérique comprise entre 4 et 11 caractères.\n\n- Les caractères acceptés sont les chiffres entre 0 et 9, les lettres entre A et Z et l’espace.\n\n- Il ne peut pas comporter uniquement des chiffres. \n\n- Pour la modification de l'émetteur et dans le cadre de campagnes commerciales, les opérateurs imposent contractuellement d'ajouter en fin de message le texte \"STOP XXXXX\". De ce fait, le message envoyé ne pourra excéder une longueur de 148 caractères au lieu des 160 caractères, le « STOP » étant rajouté automatiquement.\n",
          ),
        ),
      ),
      gmt_zone: v.optional(
        v.pipe(
          v.picklist([
            'Pacific/Midway',
            'America/Adak',
            'Etc/GMT+10',
            'Pacific/Marquesas',
            'Pacific/Gambier',
            'America/Anchorage',
            'America/Ensenada',
            'Etc/GMT+8',
            'America/Los_Angeles',
            'America/Denver',
            'America/Chihuahua',
            'America/Dawson_Creek',
            'America/Belize',
            'America/Cancun',
            'Chile/EasterIsland',
            'America/Chicago',
            'America/New_York',
            'America/Havana',
            'America/Bogota',
            'America/Caracas',
            'America/Santiago',
            'America/La_Paz',
            'Atlantic/Stanley',
            'America/Campo_Grande',
            'America/Goose_Bay',
            'America/Glace_Bay',
            'America/St_Johns',
            'America/Araguaina',
            'America/Montevideo',
            'America/Miquelon',
            'America/Godthab',
            'America/Argentina/Buenos_Aires',
            'America/Sao_Paulo',
            'America/Noronha',
            'Atlantic/Cape_Verde',
            'Atlantic/Azores',
            'Europe/Belfast',
            'Europe/Dublin',
            'Europe/Lisbon',
            'Europe/London',
            'Africa/Abidjan',
            'Europe/Amsterdam',
            'Europe/Belgrade',
            'Europe/Brussels',
            'Africa/Algiers',
            'Africa/Windhoek',
            'Asia/Beirut',
            'Africa/Cairo',
            'Asia/Gaza',
            'Africa/Blantyre',
            'Asia/Jerusalem',
            'Europe/Minsk',
            'Asia/Damascus',
            'Europe/Moscow',
            'Africa/Addis_Ababa',
            'Asia/Tehran',
            'Asia/Dubai',
            'Asia/Yerevan',
            'Asia/Kabul',
            'Asia/Yekaterinburg',
            'Asia/Tashkent',
            'Asia/Kolkata',
            'Asia/Katmandu',
            'Asia/Dhaka',
            'Asia/Novosibirsk',
            'Asia/Rangoon',
            'Asia/Bangkok',
            'Asia/Krasnoyarsk',
            'Asia/Hong_Kong',
            'Asia/Irkutsk',
            'Australia/Perth',
            'Australia/Eucla',
            'Asia/Tokyo',
            'Asia/Seoul',
            'Asia/Yakutsk',
            'Australia/Adelaide',
            'Australia/Darwin',
            'Australia/Brisbane',
            'Australia/Hobart',
            'Asia/Vladivostok',
            'Australia/Lord_Howe',
            'Etc/GMT-11',
            'Asia/Magadan',
            'Pacific/Norfolk',
            'Asia/Anadyr',
            'Pacific/Auckland',
            'Etc/GMT-12',
            'Pacific/Chatham',
            'Pacific/Tongatapu',
            'Pacific/Kiritimati',
          ]),
          v.description("Fuseau horaire de la date d'envoi"),
        ),
      ),
      keyid: v.pipe(v.string(), v.description('Clé API')),
      nostop: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Si le message n’est pas à but commercial, vous pouvez faire une demande pour retirer l’obligation du STOP. Une fois votre demande validée par nos services, vous pourrez supprimer la mention STOP SMS en ajoutant nostop = "1"',
          ),
        ),
      ),
      num: v.pipe(
        v.string(),
        v.description(
          'Numero de téléphone au format national (exemple 0680010203) ou international (example 33680010203)',
        ),
      ),
      numAzur: v.optional(v.literal('1')),
      sms: v.pipe(
        v.string(),
        v.description(
          "Message à envoyer aux destinataires. Le message doit être encodé au format utf-8 et ne contenir que des caractères existant dans l'alphabet GSM. Il est également possible d'envoyer (à l'étranger uniquement) des SMS en UCS-2, cf paramètre ucs2 pour plus de détails.",
        ),
      ),
      smslong: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Le SMS long permet de dépasser la limite de 160 caractères en envoyant un message constitué\nde plusieurs SMS.\nIl est possible d’envoyer jusqu’à 6 SMS concaténés pour une longueur totale maximale de 918\ncaractères par message.\nPour des raisons technique, la limite par SMS concaténé étant de 153 caractères.\nEn cas de modification de l’émetteur, il faut considérer l’ajout automatique de 12 caractères\ndu « STOP SMS ».\nPour envoyer un smslong, il faut ajouter le paramètre smslong aux appels. La valeur de SMS doit être le nombre maximum de sms concaténé autorisé.   Pour ne pas avoir ce message d’erreur et obtenir un calcul dynamique du nombre de SMS alors il faut renseigner smslong = "999"\n',
          ),
        ),
      ),
      tracker: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Le tracker doit être une chaine alphanumérique de moins de 50 caractères. Ce tracker sera ensuite renvoyé en paramètre des urls pour les retours des accusés de réception. ',
          ),
        ),
      ),
      ucs2: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Il est également possible d’envoyer des SMS en alphabet non latin (russe, chinois, arabe, etc) sur\nles numéros hors France métropolitaine.\nPour ce faire, la requête devrait être encodée au format UTF-8 et contenir l’argument ucs2 = "1"\nDu fait de contraintes techniques, 1 SMS unique ne pourra pas dépasser 70 caractères (au lieu\ndes 160 usuels) et dans le cas de SMS long, chaque sms ne pourra dépasser 67 caractères.\n',
          ),
        ),
      ),
    }),
    v.metadata({
      examples: [
        {
          emetteur: 'iSendPro',
          keyid: 'VOTRE_KEYID',
          num: '0600123456',
          sms: 'Bonjour! Bienvenue sur iSendPro!',
        },
      ],
    }),
  ),
  v.metadata({ ref: 'SmsUniqueRequest' }),
)

export type SmsUniqueRequest = v.InferOutput<typeof SmsUniqueRequestSchema>

export const SubaccountAddRequestSchema = v.pipe(
  v.object({
    keyid: v.string(),
    subAccountEdit: v.literal('addAccount'),
    subAccountLogin: v.string(),
    subAccountPassword: v.string(),
  }),
  v.metadata({ ref: 'SubaccountAddRequest' }),
)

export type SubaccountAddRequest = v.InferOutput<typeof SubaccountAddRequestSchema>

export const SubaccountAddResponseSchema = v.pipe(
  v.partial(
    v.object({
      etat: v.partial(
        v.object({
          etat: v.array(
            v.partial(
              v.object({
                code: v.number(),
                message: v.string(),
                subAccountId: v.string(),
                subAccountKeyId: v.string(),
                subAccountLogin: v.string(),
              }),
            ),
          ),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'SubaccountAddResponse' }),
)

export type SubaccountAddResponse = v.InferOutput<typeof SubaccountAddResponseSchema>

export const SubaccountRequestSchema = v.pipe(
  v.object({
    keyid: v.pipe(v.string(), v.description('Clé API')),
    subAccountAddCredit: v.optional(
      v.pipe(v.string(), v.description('montant du crédit à ajouter')),
    ),
    subAccountCountryCode: v.optional(v.string()),
    subAccountEdit: v.pipe(
      v.picklist(['setPrice', 'addCredit', 'setRestriction']),
      v.description(
        'action à réaliser soit setPrice pour définir un prix ou addCredit pour ajouter du credit ou setRestriction modifier la restriction stop /',
      ),
    ),
    subAccountKeyId: v.optional(v.pipe(v.string(), v.description('keyid du sous-compte'))),
    subAccountPrice: v.optional(v.string()),
    subAccountRestrictionStop: v.optional(v.picklist(['0', '1'])),
    subAccountRestrictionTime: v.optional(v.picklist(['0', '1'])),
  }),
  v.metadata({ ref: 'SubaccountRequest' }),
)

export type SubaccountRequest = v.InferOutput<typeof SubaccountRequestSchema>

export const SubaccountResponseSchema = v.pipe(
  v.partial(
    v.object({
      etat: v.partial(
        v.object({
          etat: v.array(
            v.partial(
              v.object({
                code: v.string(),
                message: v.string(),
                subAccountId: v.string(),
                subAccountKeyid: v.string(),
              }),
            ),
          ),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'SubaccountResponse' }),
)

export type SubaccountResponse = v.InferOutput<typeof SubaccountResponseSchema>
