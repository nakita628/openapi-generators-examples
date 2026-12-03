import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ApiKeyIdSchema = type('string').describe(
  'API key ID. Consists of two valid GUIDs separated by a colon.',
)

export type ApiKeyId = typeof ApiKeyIdSchema.infer

export const ApiKeyLabelSchema = type('string').describe(
  'API key label. The default value is `DeepL API Key`.',
)

export type ApiKeyLabel = typeof ApiKeyLabelSchema.infer

export const ApiKeyUsageCharactersSchema = type('number').describe(
  'Restricts the number of total characters (across text translation, document translation, and text improvement) that can be consumed by an API key in a one-month usage period.\n\nSetting the limit to `0` means the API key will not be able to consume characters.\nSetting the limit to `null` disables the limit, effectively allowing unlimited usage.\n',
)

export type ApiKeyUsageCharacters = typeof ApiKeyUsageCharactersSchema.infer

export const ApiKeyUsageSpeechToTextMillisecondsSchema = type('number').describe(
  'Restricts the number of milliseconds of speech-to-text that can be consumed by an API key in a one-month usage period.\nSetting the limit to `0` means the API key will not be able to consume speech-to-text milliseconds.\nSetting the limit to `null` disables the limit, effectively allowing unlimited usage.\n',
)

export type ApiKeyUsageSpeechToTextMilliseconds =
  typeof ApiKeyUsageSpeechToTextMillisecondsSchema.infer

export const ApiKeyUsageSpeechToSpeechMillisecondsSchema = type('number').describe(
  'Restricts the number of milliseconds of speech-to-speech that can be consumed by an API key in a one-month usage period.\nSetting the limit to `0` means the API key will not be able to consume speech-to-speech milliseconds.\nSetting the limit to `null` disables the limit, effectively allowing unlimited usage.\n',
)

export type ApiKeyUsageSpeechToSpeechMilliseconds =
  typeof ApiKeyUsageSpeechToSpeechMillisecondsSchema.infer

export const ApiKeySchema = type({
  'key_id?': ApiKeyIdSchema,
  'label?': ApiKeyLabelSchema,
  'creation_time?': type('string').describe('Timestamp when the key was created (ISO 8601 format)'),
  'deactivated_time?': type('string').describe(
    'Timestamp when the key was deactivated (ISO 8601 format). The default value is `null`.',
  ),
  'is_deactivated?': type('boolean').describe(
    'Flag indicating whether the API key is deactivated. The default value is `false`.',
  ),
  'usage_limits?': type({
    'characters?': ApiKeyUsageCharactersSchema,
    'speech_to_text_milliseconds?': ApiKeyUsageSpeechToTextMillisecondsSchema,
    'speech_to_speech_milliseconds?': ApiKeyUsageSpeechToSpeechMillisecondsSchema,
  }).describe('Usage limits for the API key.'),
}).describe('The API key.')

export type ApiKey = typeof ApiKeySchema.infer

export const ConfiguredRulesSchema = type({
  'dates_and_times?': type({
    'calendar_era?': type("'use_bc_and_ad' | 'use_bce_and_ce'").describe(
      'Formatting options for Calendar Era',
    ),
    'centuries?': type(
      "'spell_out' | 'use_arabic_numerals' | 'use_numerals' | 'use_roman_numerals'",
    ).describe('Formatting options for Centuries'),
    'date_format?': type
      .enumerated(
        'use_dd_period_mm_period_yy_with_leading_zeros_for_single_digit_days_and_months',
        'use_dd_period_mm_period_yyyy',
        'use_dd_period_mm_period_yyyy_with_leading_zeros_for_single_digit_days_and_months',
        'use_dd_period_space_abbreviated_month_yyyy_with_abbreviations_jan_period_feb_period_mrz_period_apr_period_mai_jun_period_jul_period_aug_period_sep_period_okt_period_nov_period_dez_period_without_leading_zeros_for_single_digit_days',
        'use_dd_period_space_abbreviated_month_yyyy_with_abbreviations_jan_period_febr_period_maerz_apr_period_mai_juni_juli_aug_period_sept_period_okt_period_nov_period_dez_period_without_leading_zeros_for_single_digit_days',
        'use_dd_period_space_month_yyyy_without_leading_zeros_for_single_digit_days',
        'use_dd_slash_mm_slash_yyyy',
        'use_dd_slash_mm_slash_yyyy_with_leading_zeros_for_single_digit_days_and_months',
        'use_dd_space_spelled_out_month_space_yyyy',
        'use_dd_space_spelled_out_month_space_yyyy_and_use_spanish_word_septiembre_for_ninth_month',
        'use_dd_space_spelled_out_month_space_yyyy_and_use_spanish_word_setiembre_for_ninth_month',
        'use_dd_space_spelled_out_month_space_yyyy_without_leading_zeros_for_single_digit_days',
        'use_historical_eras_and_write_numbers_in_chinese_followed_by_chinese_word_公元前_or_公元后_with_arabic_numerals_in_parentheses',
        'use_mm_slash_dd_slash_yyyy_with_leading_zeros_for_single_digit_days_and_months',
        'use_numerals_only_with_leading_zero_for_single_digits',
        'use_numerals_only_without_leading_zero_for_single_digits',
        'use_spelled_out_month_space_dd_comma_space_yyyy_and_use_spanish_word_septiembre_for_ninth_month',
        'use_spelled_out_month_space_dd_comma_space_yyyy_without_leading_zeros_for_single_digit_days',
        'use_traditional_calendar_system_with_chinese_numbers',
        'use_yyyy_chinese_word_年_mm_chinese_word_月_dd_chinese_word_日_with_chinese_numbers',
        'use_yyyy_chinese_word_年_mm_chinese_word_月_dd_chinese_word_日_without_leading_zero_for_single_digit_months_and_days',
        'use_yyyy_hyphen_mm_hyphen_dd_with_leading_zero_for_single_digit_days_and_months',
        'use_yyyy_hyphen_mm_hyphen_dd_with_leading_zeros_for_single_digit_days_and_months',
        'use_yyyy_korean word_년_space_mm_korean word_월_space_dd_korean word_일_without_leading_zero_for_single_digit_days_and_months',
        'use_yyyy_period_mm_period_dd',
        'use_yyyy_period_space_mm_period_space_dd_period_space_without_leading_zero_for_single_digit_days_and_months',
        'use_yyyy_slash_mm_slash_dd',
        'use_yyyy_slash_mm_slash_dd_with_leading_zero_for_single_digit_days_and_months',
      )
      .describe('Formatting options for Date Format'),
    'dates_in_numerical_form?': type(
      "'use_dd_hyphen_mm_hyphen_yyyy' | 'use_dd_period_mm_period_yyyy' | 'use_dd_slash_mm_slash_yyyy'",
    ).describe('Formatting options for Dates In Numerical Form'),
    'decades?': type(
      "'spell_out' | 'use_apostrophe_yy' | 'use_yy_for_20th_century_but_yyyy_for_other_centuries' | 'use_yy_without_apostrophe' | 'use_yyyy'",
    ).describe('Formatting options for Decades'),
    'hours_minutes_seconds_separator?': type("'use_colon' | 'use_period'").describe(
      'Formatting options for Hours Minutes Seconds Separator',
    ),
    'hours_minutes_separator?': type(
      "'use_colon_without_spaces' | 'use_letter_h_with_regular_space_on_either_side' | 'use_letter_h_without_spaces'",
    ).describe('Formatting options for Hours Minutes Separator'),
    'midnight_in_numerals?': type("'use_00_00' | 'use_24_00'").describe(
      'Formatting options for Midnight In Numerals',
    ),
    'single_digit_days_and_months?': type(
      "'do_not_use_leading_zero' | 'use_leading_zero'",
    ).describe('Formatting options for Single Digit Days And Months'),
    'single_digit_hours?': type("'do_not_use_leading_zero' | 'use_leading_zero'").describe(
      'Formatting options for Single Digit Hours',
    ),
    'time_format?': type
      .enumerated(
        'spell_out_time_in_words',
        'use_12_hour_clock_and_do_not_specify_morning_or_evening',
        'use_12_hour_clock_and_lowercase_am_or_pm_with_periods',
        'use_12_hour_clock_and_lowercase_am_or_pm_with_periods_except_use_noon_and_midnight_instead_of_12_am_and_12_pm',
        'use_12_hour_clock_and_lowercase_am_or_pm_without_periods',
        'use_12_hour_clock_and_lowercase_am_or_pm_without_periods_except_use_noon_and_midnight_instead_of_12_am_and_12_pm',
        'use_12_hour_clock_and_specify_morning_or_evening',
        'use_12_hour_clock_and_uppercase_am_or_pm_with_periods',
        'use_12_hour_clock_and_uppercase_am_or_pm_with_periods_except_use_noon_and_midnight_instead_of_12_am_and_12_pm',
        'use_12_hour_clock_and_uppercase_am_or_pm_without_periods',
        'use_12_hour_clock_and_uppercase_am_or_pm_without_periods_except_use_noon_and_midnight_instead_of_12_am_and_12_pm',
        'use_12_hour_clock_and_write_chinese_word_上午_or_下午_or_chinese_word_早上_or_晚上_followed_by_arabic_numerals',
        'use_12_hour_clock_and_write_chinese_word_上午_or_下午_or_chinese_word_早上_or_晚上_followed_by_arabic_numerals_with_chinese_word_点_for_hours',
        'use_12_hour_clock_and_write_chinese_word_上午_or_下午_or_chinese_word_早上_or_晚上_followed_by_arabic_numerals_with_chinese_words_时_and_分_for_hours_and_minutes',
        'use_12_hour_clock_and_write_chinese_word_上午_or_下午_or_chinese_word_早上_or_晚上_followed_by_chinese_numbers_with_chinese_words_时_and_分_for_hours_and_minutes',
        'use_12_hour_clock_with_arabic_numerals_and_colon',
        'use_12_hour_clock_with_korean_words_시_and_분',
        'use_12_hour_clock_without_leading_zero_or_minutes_for_full_hours_use_colon_as_separator_and_lowercase_am_or_pm_without_periods',
        'use_12_hour_clock_without_leading_zero_or_minutes_for_full_hours_use_colon_as_separator_and_uppercase_am_or_pm_without_periods',
        'use_12_hour_clock_without_leading_zero_use_period_as_separator_and_lowercase_am_or_pm_with_periods_and_spaces',
        'use_24_hour_clock',
        'use_24_hour_clock_with_arabic_numerals_and_colon',
        'use_24_hour_clock_with_colon_as_separator',
        'use_24_hour_clock_with_korean_words_시_and_분',
        'use_24_hour_clock_with_period_as_separator',
        'use_hh_colon_mm_german_word_uhr_with_leading_zeros_for_single_digit_hours',
        'use_hh_colon_mm_german_word_uhr_without_leading_zeros_for_single_digit_hours',
        'use_hh_period_mm_german_word_uhr_with_leading_zeros_for_single_digit_hours',
        'use_hh_period_mm_german_word_uhr_without_leading_zeros_for_single_digit_hours',
        'use_hh_period_mm_german_word_uhr_without_leading_zeros_for_single_digit_hours_and_for_full_hours_state_hour_only',
      )
      .describe('Formatting options for Time Format'),
    'writing_dates?': type("'use_dd_space_spelled_out_month_space_yyyy' | 'use_numerals'").describe(
      'Formatting options for Writing Dates',
    ),
    'years?': type(
      "'use_apostrophe_yy' | 'use_common_era' | 'use_japanese_imperial_era' | 'use_yyyy'",
    ).describe('Formatting options for Years'),
  }),
  'formatting?': type({
    'email_address_format?': type(
      "'place_domain_in_parentheses' | 'replace_at_symbol_with_english_word_at_in_brackets_and_replace_periods_with_english_word_dot_in_brackets' | 'replace_at_symbol_with_english_word_at_in_brackets_with_space_on_either_side' | 'replace_at_symbol_with_english_word_at_in_parentheses_with_space_on_either_side' | 'replace_at_symbol_with_english_word_at_with_space_on_either_side' | 'use_standard_format'",
    ).describe('Formatting options for Email Address Format'),
    'phone_number_country_code_format?': type(
      "'use_00_before_country_code' | 'use_plus_sign_before_country_code'",
    ).describe('Formatting options for Phone Number Country Code Format'),
    'phone_number_format?': type(
      "'do_not_use_spaces' | 'do_not_use_spaces_or_special_characters_between_digits_of_phone_number' | 'keep_original_format' | 'place_area_code_in_parentheses_followed_by_space' | 'separate_area_code_and_phone_number_with_slash' | 'separate_area_code_and_phone_number_with_space' | 'separate_country_code_area_code_local_prefix_and_last_four_digits_with_hyphens' | 'separate_country_code_area_code_local_prefix_and_last_four_digits_with_periods' | 'separate_country_code_area_code_local_prefix_and_last_four_digits_with_spaces' | 'use_north_american_numbering_plan_format' | 'use_space_after_country_code'",
    ).describe('Formatting options for Phone Number Format'),
    'space_between_arabic_numerals_and_unit?': type("'do_not_use'").describe(
      'Formatting options for Space Between Arabic Numerals And Unit',
    ),
    'space_between_chinese_and_english?': type("'do_not_use'").describe(
      'Formatting options for Space Between Chinese And English',
    ),
    'space_between_chinese_characters_and_arabic_numerals?': type("'do_not_use'").describe(
      'Formatting options for Space Between Chinese Characters And Arabic Numerals',
    ),
  }),
  'numbers?': type({
    'approximate_numbers?': type("'use_kanji_numbers'").describe(
      'Formatting options for Approximate Numbers',
    ),
    'currency_format?': type
      .enumerated(
        'spell_out',
        'spell_out_currency_name_followed_by_amount_in_arabic_numerals_without_space',
        'spell_out_currency_name_followed_by_amount_in_chinese',
        'use_amount_followed_by_currency_symbol_without_space',
        'use_amount_followed_by_space_then_currency_symbol',
        'use_amount_followed_by_space_then_iso_code',
        'use_amount_followed_by_space_then_spell_out_currency_name',
        'use_amount_followed_by_space_then_spell_out_currency_name_in_lowercase',
        'use_amount_followed_by_spelled_out_currency_name_in_japanese_without_space',
        'use_amount_followed_by_spelled_out_currency_name_without_space',
        'use_currency_symbol_but_spell_out_if_no_symbol_exists',
        'use_currency_symbol_but_use_iso_code_if_no_symbol_exists',
        'use_currency_symbol_followed_by_amount_in_arabic_numerals_without_space',
        'use_currency_symbol_followed_by_amount_without_space',
        'use_currency_symbol_followed_by_space_then_amount',
        'use_currency_symbol_followed_by_space_then_amount_in_arabic_numerals',
        'use_full_width_currency_symbol_followed_by_amount_without_space',
        'use_half_width_currency_symbol_followed_by_amount_without_space',
        'use_half_width_currency_symbol_followed_by_space_then_amount',
        'use_iso_code',
        'use_iso_code_followed_by_space_then_amount',
        'use_iso_code_followed_by_space_then_amount_in_arabic_numerals',
      )
      .describe('Formatting options for Currency Format'),
    'decimal_numbers_less_than_one?': type("'always_use_0_before_decimal_separator'").describe(
      'Formatting options for Decimal Numbers Less Than One',
    ),
    'decimal_separator?': type(
      "'use_comma_and_do_not_use_thousands_separator' | 'use_comma_as_decimal_separator' | 'use_comma_do_not_use_thousands_separator_and_use_period_only_for_radio_stations' | 'use_period_and_do_not_use_thousands_separator' | 'use_period_as_decimal_separator'",
    ).describe('Formatting options for Decimal Separator'),
    'dimensions_separator?': type(
      "'use_multiplication_sign_between_dimensions_with_space_on_either_side' | 'use_multiplication_sign_between_dimensions_without_space_on_either_side' | 'use_x_between_dimensions_with_space_on_either_side' | 'use_x_between_dimensions_without_space_on_either_side'",
    ).describe('Formatting options for Dimensions Separator'),
    'equation_formula_reference?': type(
      "'always_use_arabic_numerals_to_number_equations_or_formulas_referenced_in_text'",
    ).describe('Formatting options for Equation Formula Reference'),
    'kanji_numbers?': type(
      "'use_kanji_numbers_for_numbers_in_phrases_and_counting_method_based_on_native_japanese_readings'",
    ).describe('Formatting options for Kanji Numbers'),
    'large_number_format?': type(
      "'always_use_arabic_numerals' | 'spell_out_large_numbers' | 'use_abbreviations_for_large_numbers' | 'use_chinese_characters_for_ten_thousands_and_hundred_millions' | 'use_comma_to_separate_large_numbers_into_units_of_three_except_for_calendar_years' | 'use_kanji_for_trillions_hundred_millions_and_ten_thousands' | 'use_korean_words_만_억_조_with_space' | 'use_korean_words_만_억_조_without_space'",
    ).describe('Formatting options for Large Number Format'),
    'large_sums_of_money?': type(
      "'spell_out_italian_words_milione_and_miliardo' | 'use_italian_words_mio_and_mrd_instead_of_italian_words_milione_and_miliardo'",
    ).describe('Formatting options for Large Sums Of Money'),
    'large_sums_of_money_format?': type(
      "'use_amount_followed_by_abbreviation_for_million_or_billion_without_space' | 'use_amount_followed_by_space_then_abbreviation_for_million_or_billion' | 'use_amount_followed_by_space_then_english_word_million_or_billion'",
    ).describe('Formatting options for Large Sums Of Money Format'),
    'list_of_measurements_with_units?': type("'repeat_unit_for_each_measurement_in_list'").describe(
      'Formatting options for List Of Measurements With Units',
    ),
    'mathematical_expression_spacing?': type(
      "'use_space_between_elements_of_mathematical_expression_or_equation'",
    ).describe('Formatting options for Mathematical Expression Spacing'),
    'number_format?': type(
      "'use_half_width_comma_to_separate_large_numbers_into_units_of_three_except_for_calendar_years_and_use_half_width_period_as_decimal_separator'",
    ).describe('Formatting options for Number Format'),
    'number_separator?': type(
      "'do_not_use_chinese_comma_to_separate_numbers_indicating_approximate_value' | 'use_chinese_comma_to_separate_numbers_in_abbreviations'",
    ).describe('Formatting options for Number Separator'),
    'numbers_of_5_digits_or_more?': type(
      "'use_comma_as_decimal_separator_and_period_as_thousands_separator' | 'use_comma_as_decimal_separator_and_space_as_thousands_separator' | 'use_comma_as_decimal_separator_period_as_thousands_separator_and_period_for_radio_stations' | 'use_comma_as_decimal_separator_space_as_thousands_separator_and_period_for_radio_stations' | 'use_period_as_decimal_separator_and_comma_as_thousands_separator' | 'use_period_as_decimal_separator_and_space_as_thousands_separator'",
    ).describe('Formatting options for Numbers Of 5 Digits Or More'),
    'numbers_up_to_4_digits?': type(
      "'use_comma_as_decimal_separator_and_period_as_thousands_separator' | 'use_comma_as_decimal_separator_and_space_as_thousands_separator' | 'use_comma_as_decimal_separator_period_as_thousands_separator_and_period_for_radio_stations' | 'use_comma_as_decimal_separator_space_as_thousands_separator_and_period_for_radio_stations' | 'use_period_as_decimal_separator_and_comma_as_thousands_separator' | 'use_period_as_decimal_separator_and_space_as_thousands_separator'",
    ).describe('Formatting options for Numbers Up To 4 Digits'),
    'percentage_format?': type(
      "'use_arabic_numerals_followed_by_percent_symbol_without_space' | 'use_chinese_numbers_followed_by_chinese_word_百分之' | 'use_numerals_followed_by_full_width_percent_symbol_without_space' | 'use_numerals_followed_by_japanese_word_パーセント_without_space' | 'use_numerals_followed_by_korean_word_퍼센트' | 'use_numerals_followed_by_percent_symbol' | 'use_numerals_followed_by_space_then_german_word_prozent' | 'use_numerals_followed_by_space_then_half_width_percent_symbol' | 'use_numerals_followed_by_space_then_italian_word_per_cento' | 'use_numerals_followed_by_space_then_italian_word_percento' | 'use_numerals_followed_by_space_then_korean_word_퍼센트' | 'use_numerals_followed_by_space_then_percent_symbol' | 'use_numerals_followed_by_space_then_spell_out_per_cent' | 'use_numerals_followed_by_space_then_spell_out_percent' | 'use_spanish_word_por_cien' | 'use_spanish_word_por_ciento'",
    ).describe('Formatting options for Percentage Format'),
    'reference_to_symbol?': type(
      "'spell_out_symbol_name_followed_by_symbol_in_parentheses'",
    ).describe('Formatting options for Reference To Symbol'),
    'spelling_out_units?': type(
      "'abbreviate_units_of_measure_when_used_with_numeral_but_spell_out_when_used_without_numeral' | 'always_abbreviate_units_of_measure' | 'always_spell_out_units_of_measure' | 'spell_out_units_in_korean' | 'spell_out_units_of_measure_when_used_with_spelled_out_numbers_but_abbreviate_when_used_with_numeral' | 'spell_out_units_of_measure_with_katakana_or_katakana_and_kanji' | 'use_si_symbols' | 'use_unit_symbols'",
    ).describe('Formatting options for Spelling Out Units'),
    'temperature_format?': type(
      "'spell_out_unit' | 'spell_out_unit_followed_by_numerals_then_korean_word_도' | 'use_arabic_numerals_followed_by_space_then_spell_out_unit' | 'use_arabic_numerals_followed_by_unit_symbol_without_space' | 'use_arabic_numerals_then_spell_out_unit' | 'use_chinese_numbers_then_spell_out_unit' | 'use_italian_word_grado_and_do_not_specify_temperature_scale' | 'use_numerals_followed_by_japanese_word_度_without_space' | 'use_numerals_followed_by_korean_word_도' | 'use_numerals_followed_by_space_then_spell_out_unit' | 'use_numerals_followed_by_space_then_unit_symbol' | 'use_numerals_followed_by_unit_symbol_without_space' | 'use_spanish_word_grado_and_do_not_specify_temperature_scale'",
    ).describe('Formatting options for Temperature Format'),
    'thousands_separator?': type(
      "'do_not_use' | 'do_not_use_thousands_separator' | 'use_comma' | 'use_comma_to_separate_large_numbers_into_units_of_three' | 'use_period' | 'use_period_as_thousands_separator' | 'use_space' | 'use_space_as_thousands_separator' | 'use_space_to_separate_large_numbers_into_units_of_three' | 'use_straight_apostrophe_as_thousands_separator'",
    ).describe('Formatting options for Thousands Separator'),
    'units_of_measure_spacing?': type(
      "'do_not_use_space_between_numeral_and_unit_of_measure' | 'use_space_between_numeral_and_unit_of_measure'",
    ).describe('Formatting options for Units Of Measure Spacing'),
    'use_of_hiragana_and_kanji?': type(
      "'use_hiragana_japanese_word_か所_or_か月_when_using_arabic_numerals_in_horizontal_writing_but_use_kanji_japanese_word_箇所_or_箇月_when_using_kanji_numbers'",
    ).describe('Formatting options for Use Of Hiragana And Kanji'),
    'writing_numbers?': type(
      "'always_use_kanji_numbers' | 'use_arabic_numerals' | 'use_full_width_arabic_numerals_and_only_use_kanji_numbers_where_it_would_otherwise_sound_unnatural' | 'use_half_width_arabic_numerals_and_only_use_kanji_numbers_where_it_would_otherwise_sound_unnatural'",
    ).describe('Formatting options for Writing Numbers'),
    'zero_format?': type(
      "'use_chinese_word_〇_for_numbering' | 'use_chinese_word_零_for_measurement'",
    ).describe('Formatting options for Zero Format'),
  }),
  'punctuation?': type({
    'abbreviations?': type(
      "'do_not_separate_abbreviated_words' | 'separate_each_abbreviated_word_with_period_and_space' | 'separate_each_abbreviated_word_with_period_without_space' | 'separate_each_abbreviated_word_with_space_without_period'",
    ).describe('Formatting options for Abbreviations'),
    'acronyms?': type("'do_not_use_periods'").describe('Formatting options for Acronyms'),
    'ampersand_abbreviation_spacing?': type(
      "'do_not_use_spaces_before_and_after_ampersand_as_part_of_abbreviation' | 'use_spaces_before_and_after_ampersand_as_part_of_abbreviation'",
    ).describe('Formatting options for Ampersand Abbreviation Spacing'),
    'ampersand_usage?': type(
      "'use_english_word_and_except_in_company_names_common_abbreviations_titles_software_code_and_mathematical_equations' | 'use_full_width_ampersand' | 'use_german_word_und_except_in_company_names_common_abbreviations_titles_software_code_and_mathematical_equations' | 'use_half_width_ampersand'",
    ).describe('Formatting options for Ampersand Usage'),
    'apostrophe?': type("'use_curly_apostrophes' | 'use_straight_apostrophes'").describe(
      'Formatting options for Apostrophe',
    ),
    'bracket?': type(
      "'use_hexagonal_brackets' | 'use_lenticular_brackets' | 'use_parentheses' | 'use_square_brackets_for_nationality_and_hexagonal_brackets_for_historical_period'",
    ).describe('Formatting options for Bracket'),
    'chinese_mixed_with_english?': type(
      "'do_not_place_english_in_quotation_marks' | 'place_english_in_quotation_marks'",
    ).describe('Formatting options for Chinese Mixed With English'),
    'colon?': type("'use_full_width_colon' | 'use_half_width_colon'").describe(
      'Formatting options for Colon',
    ),
    'colon_between_hours_and_minutes_or_chapters_and_verses?': type(
      "'do_not_use_space_before_or_after_colon'",
    ).describe('Formatting options for Colon Between Hours And Minutes Or Chapters And Verses'),
    'colon_in_heading?': type("'use_space_after_colon_not_before'").describe(
      'Formatting options for Colon In Heading',
    ),
    'colon_to_replace_versus_or_to?': type("'do_not_use_space_before_or_after_colon'").describe(
      'Formatting options for Colon To Replace Versus Or To',
    ),
    'comma_after_conjunctive_adverbs?': type("'do_not_use' | 'use'").describe(
      'Formatting options for Comma After Conjunctive Adverbs',
    ),
    'comma_after_i_e_and_e_g?': type("'do_not_use' | 'use'").describe(
      'Formatting options for Comma After I E And E G',
    ),
    'comma_after_short_introductory_phrase?': type("'do_not_use' | 'use'").describe(
      'Formatting options for Comma After Short Introductory Phrase',
    ),
    'comma_and_semicolon?': type(
      "'use_comma_between_clauses' | 'use_semicolon_between_clauses'",
    ).describe('Formatting options for Comma And Semicolon'),
    'corner_bracket_and_periods?': type(
      "'add_period_after_closing_corner_bracket_at_end_of_sentence'",
    ).describe('Formatting options for Corner Bracket And Periods'),
    'corner_brackets_and_periods?': type(
      "'do_not_add_period_before_closing_corner_bracket_when_sentence_continues'",
    ).describe('Formatting options for Corner Brackets And Periods'),
    'dash?': type("'use_em_dash' | 'use_hyphen' | 'use_tilde'").describe(
      'Formatting options for Dash',
    ),
    'ellipsis?': type(
      "'use_ellipsis_character' | 'use_one_ellipsis_character' | 'use_six_dots_at_the_bottom' | 'use_six_dots_in_the_center' | 'use_three_dots_at_the_bottom' | 'use_three_dots_in_the_center' | 'use_three_ellipsis_characters' | 'use_three_periods' | 'use_three_periods_without_spaces' | 'use_three_spaced_periods' | 'use_two_ellipsis_characters'",
    ).describe('Formatting options for Ellipsis'),
    'em_dash?': type("'use_double_em_dash'").describe('Formatting options for Em Dash'),
    'emphasis?': type("'use_double_corner_brackets'").describe('Formatting options for Emphasis'),
    'exclamation_marks?': type("'do_not_use'").describe('Formatting options for Exclamation Marks'),
    'explanatory_note_indicator?': type("'use_double_em_dash' | 'use_parentheses'").describe(
      'Formatting options for Explanatory Note Indicator',
    ),
    'full_sentence_in_round_brackets?': type("'add_period_before_closing_round_bracket'").describe(
      'Formatting options for Full Sentence In Round Brackets',
    ),
    'highlighting_specific_expressions?': type(
      "'use_single_curly_quotation_marks' | 'use_single_straight_quotation_marks'",
    ).describe('Formatting options for Highlighting Specific Expressions'),
    'japanese_reference_materials?': type("'use_double_corner_brackets'").describe(
      'Formatting options for Japanese Reference Materials',
    ),
    'parentheses_for_supplementary_information?': type(
      "'use_parentheses_without_space_on_either_side'",
    ).describe('Formatting options for Parentheses For Supplementary Information'),
    'passage_of_time_and_movement_between_locations?': type("'use_double_em_dash'").describe(
      'Formatting options for Passage Of Time And Movement Between Locations',
    ),
    'periods_and_commas?': type(
      "'use_full_width_japanese_periods_and_full_width_japanese_commas' | 'use_full_width_japanese_periods_and_full_width_non_japanese_commas' | 'use_full_width_non_japanese_periods_and_full_width_japanese_commas' | 'use_full_width_non_japanese_periods_and_full_width_non_japanese_commas'",
    ).describe('Formatting options for Periods And Commas'),
    'periods_in_academic_degrees?': type("'do_not_use' | 'use'").describe(
      'Formatting options for Periods In Academic Degrees',
    ),
    'periods_in_direct_quotes?': type("'do_not_use' | 'use'").describe(
      'Formatting options for Periods In Direct Quotes',
    ),
    'periods_in_uppercase_initialisms_and_acronyms?': type("'do_not_use'").describe(
      'Formatting options for Periods In Uppercase Initialisms And Acronyms',
    ),
    'plus_sign_usage?': type(
      "'do_not_use_plus_sign_to_symbolize_english_word_and_unless_it_is_part_of_a_proper_noun'",
    ).describe('Formatting options for Plus Sign Usage'),
    'possessives_of_proper_names_ending_in_s_style?': type(
      "'add_apostrophe_only' | 'add_apostrophe_s'",
    ).describe('Formatting options for Possessives Of Proper Names Ending In S Style'),
    'quotation_mark?': type(
      "'use_curly_quotation_marks' | 'use_double_curly_quotation_marks' | 'use_double_straight_quotation_marks' | 'use_guillemets' | 'use_straight_quotation_marks'",
    ).describe('Formatting options for Quotation Mark'),
    'quotation_mark_and_apostrophe?': type(
      "'use_curly_quotation_marks_and_apostrophes' | 'use_double_and_single_curly_quotation_marks_and_curly_apostrophes' | 'use_double_and_single_straight_quotation_marks_and_straight_apostrophes' | 'use_guillemets_and_curly_apostrophes' | 'use_guillemets_and_straight_apostrophes' | 'use_straight_quotation_marks_and_apostrophes'",
    ).describe('Formatting options for Quotation Mark And Apostrophe'),
    'quotation_style?': type(
      "'use_corner_brackets_for_primary_quotations_and_double_corner_brackets_for_secondary_quotations' | 'use_double_curly_quotation_marks_for_primary_quotations_and_single_curly_quotation_marks_for_secondary_quotations' | 'use_double_curly_quotation_marks_for_primary_quotations_then_alternate_with_single_curly_quotation_marks_for_nested_quotations' | 'use_double_german_quotation_marks_for_primary_quotations_and_single_german_quotation_marks_for_secondary_quotations' | 'use_double_quotation_marks_for_primary_quotations_and_single_quotation_marks_for_secondary_quotations' | 'use_double_straight_quotation_marks_for_primary_quotations_and_single_straight_quotation_marks_for_secondary_quotations' | 'use_double_straight_quotation_marks_for_primary_quotations_then_alternate_with_single_straight_quotation_marks_for_nested_quotations' | 'use_guillemets_for_primary_quotations_and_double_curly_quotation_marks_for_secondary_quotations' | 'use_guillemets_for_primary_quotations_and_double_straight_quotation_marks_for_secondary_quotations' | 'use_guillemets_for_primary_quotations_and_single_guillemets_for_secondary_quotations' | 'use_guillemets_for_primary_quotations_double_curly_quotation_marks_for_secondary_quotations_and_single_curly_quotation_marks_for_further_nested_quotations' | 'use_reversed_guillemets_for_primary_quotations_and_single_reversed_guillemets_for_secondary_quotations' | 'use_single_quotation_marks_for_primary_quotations_and_double_quotation_marks_for_secondary_quotations'",
    ).describe('Formatting options for Quotation Style'),
    'range_indicator?': type
      .enumerated(
        'use_en_dash_with_spaces',
        'use_en_dash_without_space_on_either_side',
        'use_en_dash_without_spaces',
        'use_english_word_to',
        'use_full_width_dash',
        'use_full_width_wave_dash',
        'use_german_word_bis',
        'use_half_width_dash',
        'use_hyphen',
        'use_hyphen_with_space_on_either_side',
        'use_hyphen_with_spaces',
        'use_hyphen_without_space_on_either_side',
        'use_hyphen_without_spaces',
        'use_italian_words_da_a',
        'use_japanese_word_から',
        'use_korean_words_부터_까지',
        'use_spanish_words_de_a',
        'use_tilde',
      )
      .describe('Formatting options for Range Indicator'),
    'related_phrases_indicator?': type("'use_comma' | 'use_hyphen' | 'use_middle_dot'").describe(
      'Formatting options for Related Phrases Indicator',
    ),
    'round_brackets?': type(
      "'use_full_width_round_brackets' | 'use_half_width_round_brackets'",
    ).describe('Formatting options for Round Brackets'),
    'salutation?': type(
      "'do_not_use_comma_after_salutation_capitalize_following_word' | 'use_colon_after_salutation' | 'use_comma_after_salutation' | 'use_exclamation_mark_after_salutation'",
    ).describe('Formatting options for Salutation'),
    'sentence_break_indicator?': type(
      "'use_em_dash_with_space_on_either_side' | 'use_em_dash_without_space_on_either_side' | 'use_en_dash_with_space_on_either_side'",
    ).describe('Formatting options for Sentence Break Indicator'),
    'serial_comma?': type(
      "'do_not_use' | 'do_not_use_serial_comma_when_using_chinese_comma' | 'use' | 'use_serial_comma_when_using_comma'",
    ).describe('Formatting options for Serial Comma'),
    'setting_off_non_quoted_phrases?': type(
      "'use_full_width_quotation_marks' | 'use_half_width_quotation_marks'",
    ).describe('Formatting options for Setting Off Non Quoted Phrases'),
    'slash?': type(
      "'do_not_use_spaces_before_and_after_slashes' | 'use_spaces_before_and_after_slashes' | 'use_spaces_before_and_after_slashes_if_there_are_multiple_words_before_and_after_slash' | 'use_spaces_before_and_after_slashes_if_there_are_multiple_words_before_or_after_slash'",
    ).describe('Formatting options for Slash'),
    'slash_usage?': type("'do_not_use_slash_to_symbolize_english_word_or'").describe(
      'Formatting options for Slash Usage',
    ),
    'spacing_and_punctuation?': type("'do_not_use_space' | 'use_regular_space'").describe(
      'Formatting options for Spacing And Punctuation',
    ),
    'text_in_round_brackets_referring_to_previous_sentence?': type(
      "'add_period_after_closing_round_bracket' | 'add_period_before_closing_round_bracket'",
    ).describe('Formatting options for Text In Round Brackets Referring To Previous Sentence'),
    'text_in_round_brackets_supplementing_preceding_text?': type(
      "'add_period_after_closing_round_bracket'",
    ).describe('Formatting options for Text In Round Brackets Supplementing Preceding Text'),
    'titles_of_books_and_newspapers?': type(
      "'use_double_angle_brackets' | 'use_double_corner_brackets' | 'use_double_straight_quotation_marks'",
    ).describe('Formatting options for Titles Of Books And Newspapers'),
    'titles_of_creative_works_trade_names_laws_and_regulations?': type(
      "'use_single_angle_brackets' | 'use_single_corner_brackets' | 'use_single_straight_quotation_marks'",
    ).describe('Formatting options for Titles Of Creative Works Trade Names Laws And Regulations'),
    'uppercase_acronyms?': type("'do_not_use_spaces' | 'use_spaces'").describe(
      'Formatting options for Uppercase Acronyms',
    ),
  }),
  'spelling_and_grammar?': type({
    'abbreviating_french_word_numero?': type(
      "'abbreviate_as_n_then_degree_symbol' | 'abbreviate_as_n_then_o_in_superscript' | 'abbreviate_as_no'",
    ).describe('Formatting options for Abbreviating French Word Numero'),
    'abbreviation_usage?': type(
      "'do_not_use_abbreviations' | 'do_not_use_abbreviations_unless_necessary' | 'use_abbreviations' | 'use_abbreviations_as_needed'",
    ).describe('Formatting options for Abbreviation Usage'),
    'accents_and_cedillas?': type(
      "'do_not_use_on_capital_letters' | 'never_use' | 'use_even_on_capital_letters'",
    ).describe('Formatting options for Accents And Cedillas'),
    'accents_in_verbs_conjugated_like_french_word_céder?': type(
      "'use_acute_accent' | 'use_grave_accent'",
    ).describe('Formatting options for Accents In Verbs Conjugated Like French Word Céder'),
    'accents_with_subject_verb_inversion?': type(
      "'use_acute_accent' | 'use_grave_accent'",
    ).describe('Formatting options for Accents With Subject Verb Inversion'),
    'active_passive_voice?': type(
      "'use_active_voice_if_subject_is_prominent_and_agent_is_clear' | 'use_active_voice_to_describe_operations_with_user_as_subject' | 'use_active_voice_unless_agent_is_unknown_or_irrelevant' | 'use_passive_voice_as_needed' | 'use_passive_voice_for_automatic_operations_from_user_perspective' | 'use_passive_voice_if_agent_is_unknown_or_irrelevant'",
    ).describe('Formatting options for Active Passive Voice'),
    'all_caps?': type(
      "'do_not_use_all_caps_except_for_acronyms_initialisms_or_proper_nouns' | 'do_not_use_all_caps_except_for_acronyms_or_brand_names'",
    ).describe('Formatting options for All Caps'),
    'complete_sentences?': type("'always_write_complete_sentences'").describe(
      'Formatting options for Complete Sentences',
    ),
    'compound_nouns?': type("'write_as_one_word' | 'write_with_hyphen'").describe(
      'Formatting options for Compound Nouns',
    ),
    'conjunctions?': type("'never_start_sentence_with_coordinating_conjunction'").describe(
      'Formatting options for Conjunctions',
    ),
    'contractions?': type(
      "'do_not_use_contractions' | 'use_contractions' | 'use_contractions_but_avoid_negative_contractions'",
    ).describe('Formatting options for Contractions'),
    'established_loanwords?': type(
      "'use_as_is' | 'use_native_or_sino_korean_equivalents'",
    ).describe('Formatting options for Established Loanwords'),
    'eszett?': type("'replace_eszett_with_ss'").describe('Formatting options for Eszett'),
    'foreign_word_translation?': type(
      "'use_equivalent_expressions_in_chinese' | 'use_foreign_forms_or_abbreviations_for_technical_terms_or_brand_names' | 'use_literal_translation' | 'use_localized_names_for_brands_with_official_chinese_translations' | 'use_mixture_of_transliteration_and_translation' | 'use_transliteration'",
    ).describe('Formatting options for Foreign Word Translation'),
    'french_verbs_ending_in_eler_and_eter?': type(
      "'transcribe_open_e_sound_by_doubling_next_consonant' | 'transcribe_open_e_sound_with_grave_accent'",
    ).describe('Formatting options for French Verbs Ending In Eler And Eter'),
    'i_and_u_with_circumflex_accents?': type(
      "'do_not_use_circumflex_accents_except_in_verbs_and_to_distinguish_homophones' | 'use_circumflex_accents'",
    ).describe('Formatting options for I And U With Circumflex Accents'),
    'informal_address_pronouns?': type(
      "'capitalize_informal_address_pronouns' | 'do_not_capitalize_informal_address_pronouns'",
    ).describe('Formatting options for Informal Address Pronouns'),
    'latin_abbreviations?': type("'do_not_use_latin_abbreviations'").describe(
      'Formatting options for Latin Abbreviations',
    ),
    'passive_voice?': type("'avoid_passive_voice_when_agent_is_known'").describe(
      'Formatting options for Passive Voice',
    ),
    'past_participle_of_french_word_laisser_followed_by_infinitive?': type(
      "'make_french_word_laisser_agree_with_direct_object_complement_if_it_appears_before_verb' | 'use_invariable_form_french_word_laissé'",
    ).describe(
      'Formatting options for Past Participle Of French Word Laisser Followed By Infinitive',
    ),
    'personal_titles?': type("'abbreviate' | 'do_not_abbreviate'").describe(
      'Formatting options for Personal Titles',
    ),
    'pluralizing_foreign_words?': type(
      "'use_french_spelling_rules' | 'use_original_language_spelling'",
    ).describe('Formatting options for Pluralizing Foreign Words'),
    'quotation_modification?': type(
      "'do_not_modify_text_in_quotation_marks' | 'modify_text_in_quotation_marks_according_to_custom_rules'",
    ).describe('Formatting options for Quotation Modification'),
    'spanish_word_solo?': type(
      "'never_use_acute_accent' | 'use_acute_accent_when_used_as_adverb'",
    ).describe('Formatting options for Spanish Word Solo'),
    'special_characters?': type("'never_use_symbols'").describe(
      'Formatting options for Special Characters',
    ),
    'spelled_out_numbers?': type(
      "'use_hyphens' | 'use_hyphens_between_elements_under_100_and_not_separated_by_french_word_et'",
    ).describe('Formatting options for Spelled Out Numbers'),
    'umlauts?': type("'replace_umlauts_with_ae_oe_ue'").describe('Formatting options for Umlauts'),
    'unestablished_loanwords?': type(
      "'paraphrase_in_korean' | 'use_as_is' | 'use_as_is_with_explanation_in_parentheses'",
    ).describe('Formatting options for Unestablished Loanwords'),
  }),
  'style_and_tone?': type({
    'abbreviations?': type(
      "'avoid_abbreviations_and_symbols_that_can_be_spelled_out_easily' | 'use_abbreviations_and_symbols'",
    ).describe('Formatting options for Abbreviations'),
    'addressing_non_binary_people?': type(
      "'use_spanish_word_elle' | 'use_spanish_word_ellx'",
    ).describe('Formatting options for Addressing Non Binary People'),
    'addressing_the_reader?': type(
      "'use_formal_french_word_vous' | 'use_formal_italian_word_lei' | 'use_informal_french_word_tu' | 'use_informal_italian_word_tu'",
    ).describe('Formatting options for Addressing The Reader'),
    'anglicisms?': type("'avoid_anglicisms_when_there_is_a_french_equivalent'").describe(
      'Formatting options for Anglicisms',
    ),
    'binary_representation_of_gender?': type(
      "'avoid_binary_representation_of_gender_when_gender_neutral_language_can_be_used' | 'replace_binary_representations_of_gender_with_gender_neutral_language' | 'use_neutral_pronouns'",
    ).describe('Formatting options for Binary Representation Of Gender'),
    'complex_sentences?': type("'avoid_unnecessarily_complex_sentences'").describe(
      'Formatting options for Complex Sentences',
    ),
    'country_names?': type("'use_long_form' | 'use_short_form'").describe(
      'Formatting options for Country Names',
    ),
    'declarative_endings?': type(
      "'mix_hapsho_and_haeyo_styles' | 'use_hae_style' | 'use_haeyo_style' | 'use_hapsho_style' | 'use_hara_style'",
    ).describe('Formatting options for Declarative Endings'),
    'default_first_person_pronoun?': type(
      "'do_not_use_first_person_pronouns' | 'omit_first_person_subject_when_clear_from_context' | 'use_first_person_pronouns'",
    ).describe('Formatting options for Default First Person Pronoun'),
    'default_second_person_pronoun?': type(
      "'do_not_use_second_person_pronouns' | 'use_second_person_pronouns'",
    ).describe('Formatting options for Default Second Person Pronoun'),
    'directional_language?': type("'do_not_use_directional_language'").describe(
      'Formatting options for Directional Language',
    ),
    'double_negatives?': type("'do_not_use_double_negatives' | 'use_double_negatives'").describe(
      'Formatting options for Double Negatives',
    ),
    'formality?': type("'use_casual_tone' | 'use_formal_tone'").describe(
      'Formatting options for Formality',
    ),
    'gender_neutral_language_readability?': type(
      "'use_generic_masculine_for_common_compound_nouns_if_it_increases_readability'",
    ).describe('Formatting options for Gender Neutral Language Readability'),
    'gender_unspecified?': type(
      "'use_both_masculine_and_feminine_forms' | 'use_gender_neutral_terms' | 'use_masculine_form_only' | 'use_middle_dots' | 'use_parentheses' | 'use_periods'",
    ).describe('Formatting options for Gender Unspecified'),
    'gender_unspecified_or_mixed?': type(
      "'use_both_feminine_and_masculine_forms' | 'use_feminine_form_only' | 'use_inclusive_nouns_and_adjectives' | 'use_masculine_form_only' | 'use_neutral_nouns_and_adjectives'",
    ).describe('Formatting options for Gender Unspecified Or Mixed'),
    'idioms_colloquialisms_and_culture_specific_references?': type("'do_not_use'").describe(
      'Formatting options for Idioms Colloquialisms And Culture Specific References',
    ),
    'inflected_words_masculine_noun_agreement?': type(
      "'place_masculine_nouns_closest_to_inflected_words'",
    ).describe('Formatting options for Inflected Words Masculine Noun Agreement'),
    'instructions_style?': type(
      "'use_imperative' | 'use_indicative' | 'use_infinitive' | 'use_modal_verbs' | 'use_passive_voice'",
    ).describe('Formatting options for Instructions Style'),
    'mixing_styles?': type("'do_not_mix_desu_masu_style_and_dearu_style'").describe(
      'Formatting options for Mixing Styles',
    ),
    'modal_verbs?': type("'avoid_modal_verbs'").describe('Formatting options for Modal Verbs'),
    'personal_vs_impersonal_style?': type("'use_impersonal_style' | 'use_personal_style'").describe(
      'Formatting options for Personal Vs Impersonal Style',
    ),
    'positive_vs_negative_language?': type("'use_positive_language'").describe(
      'Formatting options for Positive Vs Negative Language',
    ),
    'proximity_agreement?': type("'use'").describe('Formatting options for Proximity Agreement'),
    'reader_action_required?': type("'use_you_must_when_action_is_required_from_reader'").describe(
      'Formatting options for Reader Action Required',
    ),
    'redundant_introductory_phrases?': type(
      "'avoid_redundant_introductory_phrases' | 'do_not_use_redundant_phrases_that_refer_to_current_text'",
    ).describe('Formatting options for Redundant Introductory Phrases'),
    'redundant_phrases?': type(
      "'avoid_relativizing_and_redundant_phrases' | 'do_not_use_redundant_phrases'",
    ).describe('Formatting options for Redundant Phrases'),
    'referring_to_non_binary_people?': type("'use_the_singular_and_plural_schwa'").describe(
      'Formatting options for Referring To Non Binary People',
    ),
    'short_vs_long_words?': type("'use_short_words'").describe(
      'Formatting options for Short Vs Long Words',
    ),
    'simple_words_and_sentences?': type(
      "'use_simple_words_and_sentences_avoid_hard_to_translate_words_and_figures_of_speech'",
    ).describe('Formatting options for Simple Words And Sentences'),
    'text_position_references?': type(
      "'avoid_directional_terms_as_only_reference_to_position_in_text_specify_exact_position_instead'",
    ).describe('Formatting options for Text Position References'),
    'tone?': type(
      "'use_dearu_style_to_give_impression_content_is_accurate_and_rigorous_or_to_convey_sense_of_confidence_and_reliability' | 'use_desu_masu_style_to_give_impression_content_is_plain_and_straightforward_or_to_give_reader_reassuring_or_soft_impression'",
    ).describe('Formatting options for Tone'),
    'verbal_vs_nominal_style?': type("'use_nominal_style' | 'use_verbal_style'").describe(
      'Formatting options for Verbal Vs Nominal Style',
    ),
  }),
  'vocabulary?': type({
    'abbreviations?': type("'write_original_term_then_abbreviation_and_explanation'").describe(
      'Formatting options for Abbreviations',
    ),
    'loanwords?': type(
      "'add_explanation_to_loanword_if_difficult_to_rephrase' | 'rephrase_loanword_in_daily_use_chinese_or_japanese_words_if_possible' | 'rephrase_loanword_with_another_expression_if_not_established' | 'use_loanword_as_is_if_well_established'",
    ).describe('Formatting options for Loanwords'),
  }),
}).describe(
  'The enabled rules for the style rule list including what option was selected for each rule. This schema combines rules from all supported languages.',
)

export type ConfiguredRules = typeof ConfiguredRulesSchema.infer

export const ContextSchema = type('string').describe(
  'Additional context that can influence a translation but is not translated itself.\n\nCharacters included in the `context` parameter will not be counted toward billing.',
)

export type Context = typeof ContextSchema.infer

export const GlossarySourceLanguageSchema = type
  .enumerated(
    'ar',
    'bg',
    'cs',
    'da',
    'de',
    'el',
    'en',
    'es',
    'et',
    'fi',
    'fr',
    'he',
    'hu',
    'id',
    'it',
    'ja',
    'ko',
    'lt',
    'lv',
    'nb',
    'nl',
    'pl',
    'pt',
    'ro',
    'ru',
    'sk',
    'sl',
    'sv',
    'tr',
    'uk',
    'vi',
    'zh',
  )
  .describe('The language in which the source texts in the glossary are specified.')

export type GlossarySourceLanguage = typeof GlossarySourceLanguageSchema.infer

export const GlossaryTargetLanguageSchema = type
  .enumerated(
    'ar',
    'bg',
    'cs',
    'da',
    'de',
    'el',
    'en',
    'es',
    'et',
    'fi',
    'fr',
    'he',
    'hu',
    'id',
    'it',
    'ja',
    'ko',
    'lt',
    'lv',
    'nb',
    'nl',
    'pl',
    'pt',
    'ro',
    'ru',
    'sk',
    'sl',
    'sv',
    'tr',
    'uk',
    'vi',
    'zh',
  )
  .describe('The language in which the target texts in the glossary are specified.')

export type GlossaryTargetLanguage = typeof GlossaryTargetLanguageSchema.infer

export const CreateGlossaryParametersSchema = type({
  name: type('string').describe('Name to be associated with the glossary.'),
  source_lang: GlossarySourceLanguageSchema,
  target_lang: GlossaryTargetLanguageSchema,
  entries: type('string').describe(
    'The entries of the glossary. The entries have to be specified in the format provided by the `entries_format` parameter.',
  ),
  entries_format: type("'tsv' | 'csv'").describe(
    'The format in which the glossary entries are provided. Formats currently available:\n- `tsv` (default) - tab-separated values\n- `csv` - comma-separated values\n\nSee [Supported Glossary Formats](/docs/customize/managing-glossaries#entry-formats) for details about each format.',
  ),
})

export type CreateGlossaryParameters = typeof CreateGlossaryParametersSchema.infer

export const MultilingualGlossaryTargetLanguageSchema = type
  .enumerated(
    'ar',
    'bg',
    'cs',
    'da',
    'de',
    'de-CH',
    'de-DE',
    'el',
    'en',
    'en-GB',
    'en-US',
    'es',
    'es-419',
    'es-ES',
    'et',
    'fi',
    'fr',
    'fr-CA',
    'fr-FR',
    'he',
    'hu',
    'id',
    'it',
    'ja',
    'ko',
    'lt',
    'lv',
    'nb',
    'nl',
    'pl',
    'pt',
    'pt-BR',
    'pt-PT',
    'ro',
    'ru',
    'sk',
    'sl',
    'sv',
    'tr',
    'uk',
    'vi',
    'zh',
    'zh-Hans',
    'zh-Hant',
  )
  .describe(
    'The language in which the target texts in the dictionary are specified. Besides the base languages, the\ntarget can be one of these variants: `de-CH`, `de-DE`, `en-GB`, `en-US`, `es-419`, `es-ES`, `fr-CA`,\n`fr-FR`, `pt-BR`, `pt-PT`, `zh-Hans`, or `zh-Hant`. Source languages are always base languages. The current\nlist is returned by `GET /v3/languages?resource=glossary`.\n\nA dictionary with a base target, such as `de`, applies when translating into that language and any of its\nvariants. A dictionary with a variant target, such as `de-CH`, applies only when translating into that\nexact variant.\n\nWithin one glossary, each language family uses either the base language or its variants as targets, not\nboth. For example, `de-CH` and `de-DE` can be combined, but `de` and `de-DE` cannot. Adding a dictionary\nthat breaks this rule returns a 400 error.',
  )

export type MultilingualGlossaryTargetLanguage =
  typeof MultilingualGlossaryTargetLanguageSchema.infer

export const GlossaryEntriesSchema = type('string').describe(
  'The entries of the glossary. The entries have to be specified in the format provided by the `entries_format` parameter.',
)

export type GlossaryEntries = typeof GlossaryEntriesSchema.infer

export const GlossaryEntriesFormatSchema = type("'tsv' | 'csv'").describe(
  'The format in which the glossary entries are provided. Formats currently available:\n- `tsv` (default) - tab-separated values\n- `csv` - comma-separated values\n\nSee [Supported Glossary Formats](/docs/customize/managing-glossaries#entry-formats) for details about each format.',
)

export type GlossaryEntriesFormat = typeof GlossaryEntriesFormatSchema.infer

export const GlossaryEntryCountSchema = type('number.integer').describe(
  'The number of entries in the glossary.',
)

export type GlossaryEntryCount = typeof GlossaryEntryCountSchema.infer

export const GlossaryDictionarySchema = type({
  'source_lang?': GlossarySourceLanguageSchema,
  'target_lang?': MultilingualGlossaryTargetLanguageSchema,
  'entries?': GlossaryEntriesSchema,
  'entries_format?': GlossaryEntriesFormatSchema,
  'entry_count?': GlossaryEntryCountSchema,
}).describe(
  'A dictionary contained in a multilingual glossary. Each dictionary contains the mapping of source terms to target language terms.',
)

export type GlossaryDictionary = typeof GlossaryDictionarySchema.infer

export const CreateMultilingualGlossaryParametersSchema = type({
  name: type('string').describe('Name to be associated with the glossary.'),
  dictionaries: type(GlossaryDictionarySchema)
    .array()
    .describe('Dictionaries to populate the glossary with.'),
})

export type CreateMultilingualGlossaryParameters =
  typeof CreateMultilingualGlossaryParametersSchema.infer

export const CustomInstructionSchema = type({
  id: type('string').describe('Unique identifier for the custom instruction'),
  label: type('string').describe('Name associated with the custom instruction'),
  prompt: type('string').describe('Prompt of the custom instruction'),
  'source_language?': type('string').describe('Optional source language of the custom instruction'),
}).describe('All enabled custom instructions for the style rule list')

export type CustomInstruction = typeof CustomInstructionSchema.infer

export const StyleProfileIdSchema = type('string.uuid').describe(
  'A unique ID assigned to a style profile.',
)

export type StyleProfileId = typeof StyleProfileIdSchema.infer

export const StyleProfileSchema = type({
  style_profile_id: StyleProfileIdSchema,
  name: type('string').describe('Name associated with the style profile. At most 255 characters.'),
  'description?': type('string').describe(
    'Free-text description of the style profile. At most 1000 characters. Omitted from the response\nwhen the style profile has no description.',
  ),
  'industry?': type('string').describe(
    'The industry the style profile is written for. At most 255 characters. Omitted from the response\nwhen the style profile has no industry.',
  ),
  glossary_ids: type('string.uuid[]').describe(
    'The IDs of the glossaries linked to the style profile, highest priority first. The order only\ntakes effect with `glossary_priority_order_enabled`.',
  ),
  style_rule_ids: type('string.uuid[]').describe(
    'The IDs of the style rule lists linked to the style profile. A style profile links at most one\nstyle rule list per target language.',
  ),
  translation_memory_ids: type('string.uuid[]').describe(
    'The IDs of the translation memories linked to the style profile. A style profile links at most\none translation memory per source language.',
  ),
  glossary_priority_order_enabled: type('boolean').describe(
    'Whether the order of `glossary_ids` sets priority: when two linked glossaries define the same\nsource term, the one listed first wins. When `false`, the order has no effect.',
  ),
  creation_time: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The creation time of the style profile in the ISO 8601-1:2019 format (e.g.: `2021-08-03T14:16:18.329Z`).',
  ),
  updated_time: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The time of the last update to the style profile in the ISO 8601-1:2019 format (e.g.: `2021-08-03T14:16:18.329Z`).',
  ),
})

export type StyleProfile = typeof StyleProfileSchema.infer

export const StyleIdSchema = type('string').describe('A unique ID assigned to a style rule list.')

export type StyleId = typeof StyleIdSchema.infer

export const StyleRuleNameSchema = type('string').describe(
  'Name associated with the style rule list.',
)

export type StyleRuleName = typeof StyleRuleNameSchema.infer

export const StyleRuleLanguageSchema = type
  .enumerated(
    'ar',
    'bg',
    'cs',
    'da',
    'de',
    'de-CH',
    'de-DE',
    'el',
    'en',
    'en-GB',
    'en-US',
    'es',
    'es-419',
    'es-ES',
    'et',
    'fi',
    'fr',
    'fr-CA',
    'fr-FR',
    'he',
    'hu',
    'id',
    'it',
    'ja',
    'ko',
    'lt',
    'lv',
    'nb',
    'nl',
    'pl',
    'pt',
    'pt-BR',
    'pt-PT',
    'ro',
    'ru',
    'sk',
    'sl',
    'sv',
    'th',
    'tr',
    'uk',
    'vi',
    'zh',
    'zh-Hans',
    'zh-Hant',
  )
  .describe(
    'The target language the style rule list applies to. Codes are matched case-insensitively;\nthe response returns the canonical form (for example `de-CH`).\n\nA root code (for example `en`) applies to that language and all of its variants. A variant\ncode (for example `en-GB`) applies only when `target_lang` is that variant.\n\nVariant lists for `de-CH`, `fr-CA`, `pt-BR`, and `pt-PT` are generally available. Variant\nlists for `de-DE`, `en-GB`, `en-US`, `es-419`, `es-ES`, `fr-FR`, `zh-Hans`, and `zh-Hant`\nare in beta. The current list and the status of each language are returned by\n[`GET /v3/languages?resource=style_rules&include=beta`](/docs/languages/using-the-languages-api).',
  )

export type StyleRuleLanguage = typeof StyleRuleLanguageSchema.infer

export const StyleRuleListSchema = type({
  style_id: StyleIdSchema,
  name: StyleRuleNameSchema,
  creation_time: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The creation time of the style rule list in the ISO 8601-1:2019 format (e.g.: `2021-08-03T14:16:18.329Z`).',
  ),
  updated_time: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The time of the style rule list when it was last updated in the ISO 8601-1:2019 format (e.g.: `2022-08-03T14:16:18.329Z`).',
  ),
  language: StyleRuleLanguageSchema,
  version: type('number.integer').describe(
    'The version of the style rule list. Incremented when the style rule list is updated.',
  ),
  'configured_rules?': ConfiguredRulesSchema,
  'custom_instructions?': type(CustomInstructionSchema)
    .array()
    .describe('List of custom instructions enabled for the style rule list.'),
})

export type StyleRuleList = typeof StyleRuleListSchema.infer

export const DocumentTranslationErrorSchema = type({
  'message?': type('string').describe('detailed error message'),
})

export type DocumentTranslationError = typeof DocumentTranslationErrorSchema.infer

export const DocumentKeySchema = type({
  document_key: type('string').describe(
    'The document encryption key that was sent to the client when the document was uploaded to the API.',
  ),
})

export type DocumentKey = typeof DocumentKeySchema.infer

export const FormalitySchema = type(
  "'default' | 'more' | 'less' | 'prefer_more' | 'prefer_less'",
).describe(
  'Sets whether the translated text should lean towards formal or informal language.\nThis feature is only available for certain target languages. Setting this parameter\nwith a target language that does not support formality will fail, unless one of the\n`prefer_...` options are used.\nPossible options are:\n  * `default` (default)\n  * `more` - for a more formal language\n  * `less` - for a more informal language\n  * `prefer_more` - for a more formal language if available, otherwise fallback to default formality\n  * `prefer_less` - for a more informal language if available, otherwise fallback to default formality',
)

export type Formality = typeof FormalitySchema.infer

export const GlossaryIdSchema = type('string').describe('A unique ID assigned to a glossary.')

export type GlossaryId = typeof GlossaryIdSchema.infer

export const GlossaryNameSchema = type('string').describe('Name associated with the glossary.')

export type GlossaryName = typeof GlossaryNameSchema.infer

export const SpokenTermsIdSchema = type('string.uuid').describe(
  '(beta) The ID of a Spoken Terms collection used to inform transcription.',
)

export type SpokenTermsId = typeof SpokenTermsIdSchema.infer

export const ModelTypeSchema = type(
  "'quality_optimized' | 'prefer_quality_optimized' | 'latency_optimized'",
).describe('Specifies which DeepL model should be used for translation.')

export type ModelType = typeof ModelTypeSchema.infer

export const MonolingualGlossarySchema = type({
  'glossary_id?': GlossaryIdSchema,
  'name?': type('string').describe('Name associated with the glossary.'),
  'ready?': type('boolean').describe(
    'Indicates if the newly created glossary can already be used in `translate` requests.\nIf the created glossary is not yet ready, you have to wait and check the `ready` status\nof the glossary before using it in a `translate` request.',
  ),
  'source_lang?': GlossarySourceLanguageSchema,
  'target_lang?': GlossaryTargetLanguageSchema,
  'creation_time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The creation time of the glossary in the ISO 8601-1:2019 format (e.g.: `2021-08-03T14:16:18.329Z`).',
  ),
  'entry_count?': type('number.integer').describe('The number of entries in the glossary.'),
})

export type MonolingualGlossary = typeof MonolingualGlossarySchema.infer

export const MultilingualGlossarySchema = type({
  'glossary_id?': GlossaryIdSchema,
  'name?': GlossaryNameSchema,
  'dictionaries?': type(GlossaryDictionarySchema)
    .array()
    .describe(
      'List of dictionaries contained in this glossary.\nEach dictionary contains a source and target language, as well as pairs of source and target entries.',
    ),
  'creation_time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The creation time of the glossary in the ISO 8601-1:2019 format (e.g.: `2021-08-03T14:16:18.329Z`).',
  ),
})

export type MultilingualGlossary = typeof MultilingualGlossarySchema.infer

export const MultilingualGlossaryEntriesSchema = type({
  'source_lang?': GlossarySourceLanguageSchema,
  'target_lang?': MultilingualGlossaryTargetLanguageSchema,
  'entries?': GlossaryEntriesSchema,
  'entries_format?': GlossaryEntriesFormatSchema,
})

export type MultilingualGlossaryEntries = typeof MultilingualGlossaryEntriesSchema.infer

export const MultilingualGlossaryEntriesInformationSchema = type({
  'source_lang?': GlossarySourceLanguageSchema,
  'target_lang?': MultilingualGlossaryTargetLanguageSchema,
  'entry_count?': GlossaryEntryCountSchema,
})

export type MultilingualGlossaryEntriesInformation =
  typeof MultilingualGlossaryEntriesInformationSchema.infer

export const MultilingualGlossaryEntriesResponseSchema = type({
  'dictionaries?': type(MultilingualGlossaryEntriesInformationSchema).array(),
})

export type MultilingualGlossaryEntriesResponse =
  typeof MultilingualGlossaryEntriesResponseSchema.infer

export const OutlineDetectionOptionSchema = type('boolean').describe(
  'Disable the automatic detection of XML structure by setting the `outline_detection` parameter\nto `false` and selecting the tags that should be considered structure tags. This will split sentences\nusing the `splitting_tags` parameter.',
)

export type OutlineDetectionOption = typeof OutlineDetectionOptionSchema.infer

export const OutlineDetectionOptionStrSchema = type("'0' | '1'").describe(
  'Disable the automatic detection of XML structure by setting the `outline_detection` parameter\nto `false` and selecting the tags that should be considered structure tags. This will split sentences\nusing the `splitting_tags` parameter.',
)

export type OutlineDetectionOptionStr = typeof OutlineDetectionOptionStrSchema.infer

export const PatchMultilingualGlossaryParametersSchema = type({
  'name?': GlossaryIdSchema,
  'dictionaries?': type(GlossaryDictionarySchema)
    .array()
    .describe(
      'Dictionaries to edit the glossary with. Currently only supports 0 or 1 dictionaries in the array.',
    ),
})

export type PatchMultilingualGlossaryParameters =
  typeof PatchMultilingualGlossaryParametersSchema.infer

export const SpokenTermsListInputSchema = type({
  lang: type('string').describe('Language code (ISO 639-1) for this term list.'),
  entries: type('string')
    .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
    .describe(
      'Newline-separated list of terms, one term per line. Maximum 300 characters total.\n\nTerms are case-sensitive. Each term must be non-empty, must not contain C0 or C1 control characters (such as tabs or newlines within a term), and must not have leading or trailing whitespace. Duplicate terms within a list are not allowed (comparison is case-sensitive).\n',
    ),
})

export type SpokenTermsListInput = typeof SpokenTermsListInputSchema.infer

export const CreateSpokenTermsParametersSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
    .describe('Name for the Spoken Terms collection.'),
  term_lists: type(SpokenTermsListInputSchema)
    .array()
    .describe('Array of term lists, one per language.'),
})

export type CreateSpokenTermsParameters = typeof CreateSpokenTermsParametersSchema.infer

export const PatchSpokenTermsParametersSchema = type({
  'name?': type('string')
    .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
    .describe('New name for the Spoken Terms collection.'),
  'term_lists?': type(SpokenTermsListInputSchema)
    .array()
    .describe('Term lists to merge with existing lists.'),
})

export type PatchSpokenTermsParameters = typeof PatchSpokenTermsParametersSchema.infer

export const PutSpokenTermsListParametersSchema = type({
  lang: type('string').describe('Language code (ISO 639-1) for this term list.'),
  entries: type('string')
    .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
    .describe(
      'Newline-separated list of terms, one term per line. Maximum 300 characters total.\n\nTerms are case-sensitive. Each term must be non-empty, must not contain C0 or C1 control characters (such as tabs or newlines within a term), and must not have leading or trailing whitespace. Duplicate terms within a list are not allowed (comparison is case-sensitive).\n',
    ),
})

export type PutSpokenTermsListParameters = typeof PutSpokenTermsListParametersSchema.infer

export const SpokenTermsListSchema = type({
  'lang?': type('string').describe('Language code (ISO 639-1).'),
  'entry_count?': type('number.integer').describe('Number of terms in this list.'),
})

export type SpokenTermsList = typeof SpokenTermsListSchema.infer

export const SpokenTermsSchema = type({
  'spoken_terms_id?': type('string').describe(
    'A unique ID assigned to the Spoken Terms collection.',
  ),
  'name?': type('string').describe('Name of the Spoken Terms collection.'),
  'term_lists?': type(SpokenTermsListSchema)
    .array()
    .describe('List of term lists contained in this collection.'),
  'creation_time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The creation time of the Spoken Terms collection in ISO 8601-1:2019 format (e.g.: `2025-08-03T14:16:18.329Z`).',
  ),
})

export type SpokenTerms = typeof SpokenTermsSchema.infer

export const SpokenTermsEntriesSchema = type({
  'lang?': type('string').describe('Language code (ISO 639-1).'),
  'entries?': type('string').describe('Newline-separated list of terms.'),
})

export type SpokenTermsEntries = typeof SpokenTermsEntriesSchema.infer

export const PreserveFormattingOptionSchema = type('boolean').describe(
  'Sets whether the translation engine should respect the original formatting, even if it would usually\ncorrect some aspects.',
)

export type PreserveFormattingOption = typeof PreserveFormattingOptionSchema.infer

export const PreserveFormattingOptionStrSchema = type("'0' | '1'").describe(
  'Sets whether the translation engine should respect the original formatting, even if it would usually\ncorrect some aspects.',
)

export type PreserveFormattingOptionStr = typeof PreserveFormattingOptionStrSchema.infer

export const ShowBilledCharactersSchema = type('boolean').describe(
  'When true, the response will include the billed_characters parameter, giving the\nnumber of characters from the request that will be counted by DeepL for billing purposes.',
)

export type ShowBilledCharacters = typeof ShowBilledCharactersSchema.infer

export const SplitSentencesOptionSchema = type("'0' | '1' | 'nonewlines'").describe(
  'Sets whether the translation engine should first split the input into sentences.\n\nPossible values are:\n  * 0 - no splitting at all, whole input is treated as one sentence\n  * 1 (default when tag_handling is not set to html) - splits on punctuation and on newlines\n  * nonewlines (default when tag_handling=html) - splits on punctuation only, ignoring newlines',
)

export type SplitSentencesOption = typeof SplitSentencesOptionSchema.infer

export const SourceLanguageSchema = type('string').describe(
  'Language of the text to be translated. If this parameter is omitted, the API will attempt to\ndetect the language of the text and translate it.\n\nFor the full list of supported source languages, see [supported languages](https://developers.deepl.com/docs/getting-started/supported-languages) or query the [`GET /v3/languages` endpoint](https://developers.deepl.com/docs/languages/using-the-languages-api).',
)

export type SourceLanguage = typeof SourceLanguageSchema.infer

export const TranslationMemoryIdSchema = type('string.uuid').describe(
  'A unique ID assigned to a translation memory.',
)

export type TranslationMemoryId = typeof TranslationMemoryIdSchema.infer

export const TranslationMemorySourceLanguageSchema = type
  .enumerated(
    'ar',
    'bg',
    'cs',
    'da',
    'de',
    'el',
    'en',
    'es',
    'et',
    'fi',
    'fr',
    'he',
    'hu',
    'id',
    'it',
    'ja',
    'ko',
    'lt',
    'lv',
    'nb',
    'nl',
    'pl',
    'pt',
    'ro',
    'ru',
    'sk',
    'sl',
    'sv',
    'th',
    'tr',
    'uk',
    'vi',
    'zh',
  )
  .describe('The source language of the translation memory.')

export type TranslationMemorySourceLanguage = typeof TranslationMemorySourceLanguageSchema.infer

export const TranslationMemoryTargetLanguageSchema = type
  .enumerated(
    'ar',
    'bg',
    'cs',
    'da',
    'de',
    'de-ch',
    'de-de',
    'el',
    'en',
    'en-gb',
    'en-us',
    'es',
    'es-419',
    'es-es',
    'et',
    'fi',
    'fr',
    'fr-ca',
    'fr-fr',
    'he',
    'hu',
    'id',
    'it',
    'ja',
    'ko',
    'lt',
    'lv',
    'nb',
    'nl',
    'pl',
    'pt-br',
    'pt-pt',
    'ro',
    'ru',
    'sk',
    'sl',
    'sv',
    'th',
    'tr',
    'uk',
    'vi',
    'zh',
    'zh-hans',
    'zh-hant',
  )
  .describe(
    "The list of target languages available in the translation memory. A translation memory's target language must be compatible with the `target_lang` specified in a translation request.",
  )

export type TranslationMemoryTargetLanguage = typeof TranslationMemoryTargetLanguageSchema.infer

export const TranslationMemorySchema = type({
  translation_memory_id: TranslationMemoryIdSchema,
  name: type('string').describe('Name associated with the translation memory.'),
  source_language: TranslationMemorySourceLanguageSchema,
  target_languages: type(TranslationMemoryTargetLanguageSchema)
    .array()
    .describe('The list of target languages available in the translation memory.'),
  segment_count: type('number.integer').describe(
    'The number of segments stored in the translation memory.',
  ),
  'creation_time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The creation time of the translation memory in the ISO 8601-1:2019 format (e.g.: `2021-08-03T14:16:18.329Z`).',
  ),
  'updated_time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The time of the last update to the translation memory in the ISO 8601-1:2019 format (e.g.: `2021-08-03T14:16:18.329Z`).',
  ),
})

export type TranslationMemory = typeof TranslationMemorySchema.infer

export const TranslationMemoryTargetSegmentSchema = type({
  target_segment_id: type('string').describe('A unique ID assigned to the target segment.'),
  target_language: TranslationMemoryTargetLanguageSchema,
  target_text: type('string').describe('The translated text.'),
  'creation_time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time the translation was added, in the ISO 8601-1:2019 format.'),
  'updated_time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time the translation was last changed, in the ISO 8601-1:2019 format.'),
  'last_used_time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The time the translation was last applied to a translation request, in the ISO 8601-1:2019\nformat. Absent if it has never been used.',
  ),
}).describe('A translation of a source segment in one target language.')

export type TranslationMemoryTargetSegment = typeof TranslationMemoryTargetSegmentSchema.infer

export const TranslationMemorySegmentSchema = type({
  source_segment_id: type('string').describe('A unique ID assigned to the source segment.'),
  source_text: type('string').describe('The source text of the segment.'),
  'creation_time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time the segment was added, in the ISO 8601-1:2019 format.'),
  'updated_time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time the segment was last changed, in the ISO 8601-1:2019 format.'),
  'last_used_time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The time the segment was last applied to a translation, in the ISO 8601-1:2019 format. Absent\nif the segment has never been used.',
  ),
  targets: type(TranslationMemoryTargetSegmentSchema)
    .array()
    .describe('The translations of this source segment, one per target language.'),
}).describe('A source segment stored in a translation memory, with its translations.')

export type TranslationMemorySegment = typeof TranslationMemorySegmentSchema.infer

export const CreateTranslationMemoryExportSchema = type({
  job_id: type('string.uuid').describe(
    "The identifier of the export job. Use it to poll the job's status.",
  ),
  parameters: type({ 'translation_memory_id?': TranslationMemoryIdSchema }),
}).describe('A reference to a translation memory export job.')

export type CreateTranslationMemoryExport = typeof CreateTranslationMemoryExportSchema.infer

export const TranslationMemoryJobResultSchema = type({
  status: type("'awaiting_input' | 'processing' | 'completed' | 'failed' | 'expired'").describe(
    "The job's current state:\n * `awaiting_input` - the job exists but the file has not been uploaded yet (import only)\n * `processing` - the file was received and is being processed\n * `completed` - the job finished successfully\n * `failed` - the job did not finish; see `error`\n * `expired` - the job is too old to act on; create a new one",
  ),
  'status_metadata?': type({
    'required_action?': type('string').describe('What the job is waiting for.'),
  }).describe(
    'Extra context for states that need you to act. Present only when there is something to do.',
  ),
  'download_url?': type('string.url').describe(
    'A short-lived URL to download the exported TMX file from. Present on completed export jobs\nonly. Download the file rather than storing this URL.',
  ),
  'expires_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The time `download_url` stops working, in the ISO 8601-1:2019 format. Present on completed\nexport jobs only.',
  ),
  'error?': type({ 'message?': type('string').describe('A description of the failure.') }).describe(
    'Why the job failed. Present only when `status` is `failed`.',
  ),
  'translation_memory_id?': TranslationMemoryIdSchema,
  'skipped_segment_count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'How many segments in the uploaded file were not imported, for example because they were\nmalformed or duplicated an existing segment. Present on completed import jobs only. A non-zero\nvalue does not mean the import failed.',
    ),
}).describe('The status of a translation memory job and, once it finishes, its output.')

export type TranslationMemoryJobResult = typeof TranslationMemoryJobResultSchema.infer

export const TranslationMemoryJobSchema = type({
  job_id: type('string.uuid').describe('The identifier of the job.'),
  product: type('string').describe(
    'The DeepL product the job belongs to. Always `translation_memory`.',
  ),
  operation: type("'import' | 'export'").describe('Which kind of job this is.'),
  creation_time: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time the job was created, in the ISO 8601-1:2019 format.'),
  updated_time: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time the job last changed state, in the ISO 8601-1:2019 format.'),
  'source_file?': type({
    'content_type?': type('string').describe('The MIME type declared for the uploaded file.'),
    'content_length?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('The size in bytes declared for the uploaded file.'),
  }).describe('The file declared when the import job was created. Omitted for export jobs.'),
  parameters: type({
    'translation_memory_id?': TranslationMemoryIdSchema,
    'display_name?': type('string').describe(
      'The name given to the translation memory the import creates.',
    ),
  }).describe(
    'The parameters the job was created with. Import jobs report `display_name`; export jobs report\n`translation_memory_id`.',
  ),
  results: type(TranslationMemoryJobResultSchema)
    .array()
    .describe(
      "The job's outcome. This array always holds exactly one entry. It is an array so that jobs\nproducing multiple outputs can be represented without a breaking change.",
    ),
}).describe(
  "The state of a translation memory import or export job. Fields that do not apply to the job's\n`operation` are omitted.",
)

export type TranslationMemoryJob = typeof TranslationMemoryJobSchema.infer

export const TranslationMemoryThresholdSchema = type(
  'number.integer >= 0 & number.integer <= 100',
).describe(
  'The minimum matching percentage required for a translation memory segment to be applied (recommended to be 75% or higher). A value below 50 is treated as 50.',
)

export type TranslationMemoryThreshold = typeof TranslationMemoryThresholdSchema.infer

export const TagHandlingOptionSchema = type("'xml' | 'html'").describe(
  'Sets which kind of tags should be handled. Options currently available:\n * `xml`\n * `html`',
)

export type TagHandlingOption = typeof TagHandlingOptionSchema.infer

export const TagHandlingVersionOptionSchema = type("'v2' | 'v1'").describe(
  'Sets which version of the tag handling algorithm should be used. Options currently available:\n* `v1`: Traditional algorithm (will become deprecated in the future).\n* `v2`: Improved algorithm released in October 2025. This is the default.\n\nThe `tag_handling_version` field in the response shows which version was applied.',
)

export type TagHandlingVersionOption = typeof TagHandlingVersionOptionSchema.infer

export const TagCommaSeparatedListSchema = type('string').describe(
  'Comma-separated list of XML tags.',
)

export type TagCommaSeparatedList = typeof TagCommaSeparatedListSchema.infer

export const NonSplittingTagCommaSeparatedListSchema = TagCommaSeparatedListSchema.describe(
  'Comma-separated list of XML tags which never split sentences.',
)

export type NonSplittingTagCommaSeparatedList = typeof NonSplittingTagCommaSeparatedListSchema.infer

export const TagListSchema = type('string[]').describe('List of XML tags.')

export type TagList = typeof TagListSchema.infer

export const NonSplittingTagListSchema = TagListSchema.describe(
  'List of XML tags which never split sentences.\n\n\nFor some XML files, finding tags with textual content and splitting sentences using those tags won\'t yield the best results. The following example shows the engine splitting sentences on `par` tags and proceeding to translate the parts separately, resulting in an incorrect translation:\n * Example request:\n```\n<par>The firm said it had been </par><par> conducting an internal investigation.</par>\n```\n * Example response:\n```\n<par>Die Firma sagte, es sei eine gute Idee gewesen.</par><par> Durchführung einer internen Untersuchung.</par>\n```\n\n\nAs this can lead to bad translations, this type of structure should either be avoided, or the `non_splitting_tags` parameter should be set. The following example shows the same call, with the parameter set to `par`:\n * Example request:\n```\n<par>The firm said it had been </par><par> conducting an internal investigation.</par>\n```\n * Example response:\n```\n<par>Die Firma sagte, dass sie</par><par> eine interne Untersuchung durchgeführt</par><par> habe</par><par>.</par>\n```\n\n\nThis time, the sentence is translated as a whole. The XML tags are now considered markup and copied into the translated sentence. As the translation of the words "had been" has moved to another position in the German sentence, the two par tags are duplicated (which is expected here).',
)

export type NonSplittingTagList = typeof NonSplittingTagListSchema.infer

export const SplittingTagCommaSeparatedListSchema = TagCommaSeparatedListSchema.describe(
  "Comma-separated list of XML tags which always cause splits.\n\n\nSee the example in the `outline_detection` parameter's description.",
)

export type SplittingTagCommaSeparatedList = typeof SplittingTagCommaSeparatedListSchema.infer

export const SplittingTagListSchema = TagListSchema.describe(
  "List of XML tags which always cause splits.\n\n\nSee the example in the `outline_detection` parameter's description.",
)

export type SplittingTagList = typeof SplittingTagListSchema.infer

export const IgnoreTagCommaSeparatedListSchema = TagCommaSeparatedListSchema.describe(
  'Comma-separated list of XML tags that indicate text not to be translated.',
)

export type IgnoreTagCommaSeparatedList = typeof IgnoreTagCommaSeparatedListSchema.infer

export const IgnoreTagListSchema = TagListSchema.describe(
  'List of XML tags that indicate text not to be translated.',
)

export type IgnoreTagList = typeof IgnoreTagListSchema.infer

export const TargetLanguageSchema = type('string').describe(
  'The language into which the text should be translated.\n\nFor the full list of supported target languages, see [supported languages](https://developers.deepl.com/docs/getting-started/supported-languages) or query the [`GET /v3/languages` endpoint](https://developers.deepl.com/docs/languages/using-the-languages-api).',
)

export type TargetLanguage = typeof TargetLanguageSchema.infer

export const TargetLanguageWriteSchema = type(
  "'de' | 'en' | 'en-GB' | 'en-US' | 'es' | 'fr' | 'it' | 'ja' | 'ko' | 'pt' | 'pt-BR' | 'pt-PT' | 'zh' | 'zh-Hans'",
).describe('The language for the text improvement.')

export type TargetLanguageWrite = typeof TargetLanguageWriteSchema.infer

export const UsageResponseSchema = type({
  'character_count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Characters translated so far in the current billing period.'),
  'character_limit?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Current maximum number of characters that can be translated per billing period. If cost control is set, the cost control limit will be returned in this field.',
    ),
  'document_count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Documents translated so far in the current billing period. Only present for accounts with a document limit.',
    ),
  'document_limit?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Current maximum number of documents that can be translated per billing period. Only present for accounts with a document limit.',
    ),
  'team_document_count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Documents translated by all users in the team so far in the current billing period. Only present for accounts with a team document limit.',
    ),
  'team_document_limit?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Current maximum number of documents that can be translated by the team per billing period. Only present for accounts with a team document limit.',
    ),
  'products?': type(
    type({
      'product_type?': type('string').describe("The type of product (e.g., 'write', 'translate')."),
      'billing_unit?': type("'characters' | 'minutes'").describe(
        'The billing unit for this product type.',
      ),
      'api_key_unit_count?': type('number.integer').describe(
        'Units used for this product by this API key in the current period.',
      ),
      'account_unit_count?': type('number.integer').describe(
        'Total units used for this product in the current period.',
      ),
      'api_key_character_count?': type('number.integer').describe(
        'Use api_key_unit_count instead. Characters used for this product by this API key in the current period."',
      ),
      'character_count?': type('number.integer').describe(
        'Use account_unit_count instead. Total characters used for this product in the current period."',
      ),
    }),
  )
    .array()
    .describe('Only present for API Pro users. Per-product usage details.'),
  'api_key_character_count?': type('number.integer').describe(
    'Only present for API Pro users. Total characters used by this API key in the current period.',
  ),
  'api_key_character_limit?': type('number.integer').describe(
    'Only present for API Pro users. Character limit for this API key in the current period.',
  ),
  'speech_to_text_milliseconds_count?': type('number.integer').describe(
    'Deprecated. Always returns 0. Use speech_to_text_minutes_count instead.',
  ),
  'speech_to_text_milliseconds_limit?': type('number.integer').describe(
    'Deprecated. Always returns 0. Use speech_to_text_minutes_limit instead.',
  ),
  'speech_to_text_minutes_count?': type('number.integer').describe(
    'Only present for API Pro users. Minutes of speech-to-text used in the current period. Milliseconds are rounded up to the nearest minute.',
  ),
  'speech_to_text_minutes_limit?': type('number.integer').describe(
    'Only present for API Pro users. Maximum minutes of speech-to-text that can be used in the current billing period.',
  ),
  'speech_to_speech_minutes_count?': type('number.integer').describe(
    'Only present for API Pro users. Minutes of speech-to-speech used in the current period. Milliseconds are rounded up to the nearest minute.',
  ),
  'speech_to_speech_minutes_limit?': type('number.integer').describe(
    'Only present for API Pro users. Maximum minutes of speech-to-speech that can be used in the current billing period.',
  ),
  'start_time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Only present for API Pro users. Start time of the current billing period (ISO 8601).',
  ),
  'end_time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Only present for API Pro users. End time of the current billing period (ISO 8601).'),
})

export type UsageResponse = typeof UsageResponseSchema.infer

export const VoiceFormalitySchema = type(
  "'default' | 'formal' | 'more' | 'informal' | 'less'",
).describe(
  'Sets whether the translated text should lean towards formal or informal language.\nPossible options are:\n  * `default` - use the default formality for the target language\n  * `formal`/`more` - for a more formal language\n  * `informal`/`less` - for a more informal language',
)

export type VoiceFormality = typeof VoiceFormalitySchema.infer

export const VoiceMessageFormatSchema = type("'json' | 'msgpack'").describe(
  'Message encoding format for WebSocket communication. Determines how messages are serialized and transmitted.\nUsing `json`,  messages are JSON-encoded and sent as TEXT WebSocket frames. All binary fields (such as audio data) are base64-encoded strings.\nUsing `msgpack`, messages are MessagePack-encoded and sent as BINARY WebSocket frames. All binary fields (such as audio data) contain raw binary data.\n\nFor more details, see [Message Encoding](/docs/voice/message-encoding).',
)

export type VoiceMessageFormat = typeof VoiceMessageFormatSchema.infer

export const VoiceTargetMediaVoiceSchema = type("'male' | 'female' | 'match'").describe(
  "Target audio voice selection for synthesized speech. The default voice is language dependent.\nUse `match` for speaker match, which produces translated speech with a voice close to the speaker's voice. Speaker match is only available for target languages whose translated speech is provided by DeepL, not for languages provided through external service partners. See the [supported languages table](/docs/voice/supported-voice-languages) for details.\nRequesting `match` for a target language that does not support it is not an error: the session is created and that language's translated speech uses a preset voice instead.\n",
)

export type VoiceTargetMediaVoice = typeof VoiceTargetMediaVoiceSchema.infer

export const VoiceSourceMediaContentTypeSchema = type
  .enumerated(
    'audio/auto',
    'audio/flac',
    'audio/mpeg',
    'audio/ogg',
    'audio/webm',
    'audio/x-matroska',
    'audio/ogg;codecs=flac',
    'audio/ogg;codecs=opus',
    'audio/pcm;encoding=alaw;rate=8000',
    'audio/pcm;encoding=ulaw;rate=8000',
    'audio/pcm;encoding=s16le;rate=8000',
    'audio/pcm;encoding=s16le;rate=16000',
    'audio/pcm;encoding=s16le;rate=44100',
    'audio/pcm;encoding=s16le;rate=48000',
    'audio/webm;codecs=opus',
    'audio/x-matroska;codecs=aac',
    'audio/x-matroska;codecs=flac',
    'audio/x-matroska;codecs=mp3',
    'audio/x-matroska;codecs=opus',
  )
  .describe(
    ' The audio format for streaming, which specifies container, codec, and encoding parameters. See the table below for supported formats. If `audio/auto` is specified, the server will auto-detect the container and codec for all supported combinations, except PCM. That requires explicit encoding parameters. All formats need to be single channel audio.\n \n | Content Type                          | Container                                         | Codec                                     |\n | :------------------------------------ | :------------------------------------------------ | :---------------------------------------- |\n | `audio/auto`                          | Auto-detect: FLAC / Matroska / MPEG / Ogg / WebM  | Auto-detect AAC / FLAC / MP3 / OPUS       |\n | `audio/flac`                          | FLAC (flac)                                       | FLAC                                      |\n | `audio/mpeg`                          | MPEG (mp3/m4a)                                    | MP3                                       |\n | `audio/ogg`                           | Ogg (ogg/oga)                                     | Auto-detect FLAC / OPUS                   |\n | `audio/webm`                          | WebM (webm)                                       | OPUS                                      |\n | `audio/x-matroska`                    | Matroska (mkv/mka)                                | Auto-detect: AAC / FLAC / MP3 / OPUS      |\n | `audio/ogg;codecs=flac`               | Ogg (ogg/oga)                                     | FLAC                                      |\n | `audio/ogg;codecs=opus`               | Ogg (ogg/oga)                                     | OPUS                                      |\n | `audio/pcm;encoding=alaw;rate=8000`   | -                                                 | PCM A-Law 8000 Hz (G.711)                 |\n | `audio/pcm;encoding=ulaw;rate=8000`   | -                                                 | PCM µ-Law 8000 Hz (G.711)                 |\n | `audio/pcm;encoding=s16le;rate=8000`  | -                                                 | PCM signed 16-bit little-endian 8000 Hz   |\n | `audio/pcm;encoding=s16le;rate=16000` | -                                                 | PCM signed 16-bit little-endian 16000 Hz  |\n | `audio/pcm;encoding=s16le;rate=44100` | -                                                 | PCM signed 16-bit little-endian 44100 Hz  |\n | `audio/pcm;encoding=s16le;rate=48000` | -                                                 | PCM signed 16-bit little-endian 48000 Hz  |\n | `audio/webm;codecs=opus`              | WebM (webm)                                       | OPUS                                      |\n | `audio/x-matroska;codecs=aac`         | Matroska (mkv/mka)                                | AAC                                       |\n | `audio/x-matroska;codecs=flac`        | Matroska (mkv/mka)                                | FLAC                                      |\n | `audio/x-matroska;codecs=mp3`         | Matroska (mkv/mka)                                | MP3                                       |\n | `audio/x-matroska;codecs=opus`        | Matroska (mkv/mka)                                | OPUS                                      |\n \n\nWe recommend the following bitrates as good tradeoff between quality and bandwidth:\n - AAC: 96 kbps\n - FLAC: 256 kbps  (16000 Hz)\n - MP3: 128 kbps\n - OPUS: 32 kbps (recommendation for low bandwidth scenarios)\n - PCM: 256 kbps (16000 Hz, default recommendation)\n ',
  )

export type VoiceSourceMediaContentType = typeof VoiceSourceMediaContentTypeSchema.infer

export const VoiceSourceLanguageSchema = type
  .enumerated(
    'ar',
    'bg',
    'bn',
    'ca',
    'cs',
    'da',
    'de',
    'el',
    'en',
    'es',
    'et',
    'fi',
    'fr',
    'ga',
    'gl',
    'he',
    'hi',
    'hr',
    'hu',
    'id',
    'it',
    'ja',
    'ko',
    'lt',
    'lv',
    'ms',
    'mt',
    'nb',
    'nl',
    'pl',
    'pt',
    'ro',
    'ru',
    'sk',
    'sl',
    'sv',
    'ta',
    'th',
    'tl',
    'tr',
    'uk',
    'vi',
    'zh',
  )
  .describe(
    'The source language of the audio stream. It can be left empty or must be one of the supported Voice API source languages and comply with IETF BCP 47 language tags.\nNote: Some source transcription languages are provided through external service partners. See the [supported languages table](/docs/voice/supported-voice-languages) for details.\n',
  )

export type VoiceSourceLanguage = typeof VoiceSourceLanguageSchema.infer

export const VoiceSourceLanguageModeSchema = type("'auto' | 'fixed'").describe(
  'Controls how the source_language value is used.\n- `auto`: Treats source language as a hint; server can override\n- `fixed`: Treats source language as mandatory; server must use this language',
)

export type VoiceSourceLanguageMode = typeof VoiceSourceLanguageModeSchema.infer

export const VoiceTargetLanguagesSchema = type(
  type(
    type.enumerated(
      'ar',
      'bg',
      'bn',
      'ca',
      'cs',
      'da',
      'de',
      'el',
      'en',
      'en-GB',
      'en-US',
      'es',
      'es-419',
      'et',
      'fi',
      'fr',
      'fr-CA',
      'fr-FR',
      'ga',
      'gl',
      'he',
      'hi',
      'hr',
      'hu',
      'id',
      'it',
      'ja',
      'ko',
      'lt',
      'lv',
      'ms',
      'mt',
      'nb',
      'nl',
      'pl',
      'pt',
      'pt-BR',
      'pt-PT',
      'ro',
      'ru',
      'sk',
      'sl',
      'sv',
      'ta',
      'th',
      'tl',
      'tr',
      'uk',
      'vi',
      'zh',
      'zh-HANS',
      'zh-HANT',
    ),
  ).array(),
)
  .and(type('unknown[] <= 5'))
  .describe(
    'List of target languages for translation. The stream will emit translations for each language. Language identifiers must comply with IETF BCP 47. See the [supported languages table](/docs/voice/supported-voice-languages) for details.\n',
  )

export type VoiceTargetLanguages = typeof VoiceTargetLanguagesSchema.infer

export const VoiceTargetMediaLanguagesSchema = type(
  type(
    type.enumerated(
      'ar',
      'bg',
      'ca',
      'cs',
      'da',
      'de',
      'el',
      'en',
      'en-GB',
      'en-US',
      'es',
      'es-419',
      'fi',
      'fr',
      'fr-CA',
      'fr-FR',
      'gl',
      'he',
      'hi',
      'hr',
      'hu',
      'id',
      'it',
      'ja',
      'ko',
      'ms',
      'nb',
      'nl',
      'pl',
      'pt',
      'pt-BR',
      'pt-PT',
      'ro',
      'ru',
      'sk',
      'sl',
      'sv',
      'ta',
      'th',
      'tl',
      'tr',
      'uk',
      'vi',
      'zh',
      'zh-HANS',
      'zh-HANT',
    ),
  ).array(),
)
  .and(type('unknown[] <= 1'))
  .describe(
    'List of target languages for which to generate synthesized audio. Languages specified here will automatically be added to target_languages if not already present, ensuring you receive both text translation and audio synthesis for these languages. If omitted, only text transcription and translation will be provided (no audio synthesis). Language identifiers must comply with IETF BCP 47.\nNote: Some translated audio languages are provided through external service partners. See the [supported languages table](/docs/voice/supported-voice-languages) for details.\n',
  )

export type VoiceTargetMediaLanguages = typeof VoiceTargetMediaLanguagesSchema.infer

export const VoiceTargetMediaContentTypeSchema = type(
  "'audio/flac' | 'video/mp2t;codecs=aac' | 'video/mp2t;codecs=opus' | 'audio/ogg' | 'audio/ogg;codecs=flac' | 'audio/ogg;codecs=opus' | 'audio/opus' | 'audio/pcm;encoding=alaw;rate=8000' | 'audio/pcm;encoding=ulaw;rate=8000' | 'audio/pcm;encoding=s16le;rate=16000' | 'audio/pcm;encoding=s16le;rate=24000' | 'audio/webm' | 'audio/webm;codecs=opus' | 'audio/x-matroska;codecs=aac' | 'audio/x-matroska;codecs=flac' | 'audio/x-matroska;codecs=opus'",
).describe(
  ' The audio format for synthesized target media streaming.\n Specifies container, codec, and encoding parameters for the audio returned in target_media_chunk messages.\n If not specified, defaults to audio/webm;codecs=opus.\n Only applies when target_media_languages is specified.\n \n | Content Type | Container | Codec |\n | :--- | :--- | :--- |\n | `audio/flac` | FLAC (flac) | FLAC 24000 Hz |\n | `video/mp2t;codecs=aac` | MPEG Transport Stream (Audio only) | AAC 70 kbit/s |\n | `video/mp2t;codecs=opus` | MPEG Transport Stream (Audio only) | OPUS 32 kbit/s |\n | `audio/ogg` | Ogg (ogg/oga) | OPUS 32 kbit/s |\n | `audio/ogg;codecs=flac` | Ogg (ogg/oga) | FLAC 24000 Hz |\n | `audio/ogg;codecs=opus` | Ogg (ogg/oga) | OPUS 32 kbit/s |\n | `audio/opus` | - | OPUS 32 kbit/s |\n | `audio/pcm;encoding=alaw;rate=8000` | - | PCM A-Law 8000 Hz (G.711) |\n | `audio/pcm;encoding=ulaw;rate=8000` | - | PCM µ-Law 8000 Hz (G.711) |\n | `audio/pcm;encoding=s16le;rate=16000` | - | PCM signed 16-bit little-endian 16000 Hz |\n | `audio/pcm;encoding=s16le;rate=24000` | - | PCM signed 16-bit little-endian 24000 Hz |\n | `audio/webm` | WebM (webm) | OPUS 32 kbit/s  |\n | `audio/webm;codecs=opus` | WebM (webm) | OPUS 32 kbit/s |\n | `audio/x-matroska;codecs=aac` | Matroska (mkv/mka) | AAC 70 kbit/s |\n | `audio/x-matroska;codecs=flac` | Matroska (mkv/mka) | FLAC 24000 Hz |\n | `audio/x-matroska;codecs=opus` | Matroska (mkv/mka) | OPUS 32 kbit/s |\n \n We recommend the following formats as good tradeoffs between quality and bandwidth:\n - OPUS (WebM): 32 kbps, recommended for low bandwidth scenarios (default)\n - PCM 24kHz: 384 kbps, high quality',
)

export type VoiceTargetMediaContentType = typeof VoiceTargetMediaContentTypeSchema.infer

export const VoiceStreamingResponseSchema = type({
  streaming_url: type('string').describe(
    'The WebSocket URL to use for establishing [the stream connection](/api-reference/voice/websocket-streaming).\n',
  ),
  token: type('string').describe(
    'A unique ephemeral token for authentication with the streaming endpoint. Pass this as a query parameter when connecting to [the streaming URL](/api-reference/voice/websocket-streaming). This token is ephemeral and valid for a short time and one-time use only.\n',
  ),
  'session_id?': type('string').describe(
    'Internal use only. A unique identifier for the requested stream.\n',
  ),
})

export type VoiceStreamingResponse = typeof VoiceStreamingResponseSchema.infer

export const WritingStyleSchema = type(
  "'academic' | 'business' | 'casual' | 'default' | 'simple' | 'prefer_academic' | 'prefer_business' | 'prefer_casual' | 'prefer_simple'",
).describe(
  'Specify a style to rephrase your text in a way that fits your audience and goals.\nThe `prefer_` prefix allows falling back to the default style if the language does not yet support styles.',
)

export type WritingStyle = typeof WritingStyleSchema.infer

export const WritingToneSchema = type(
  "'confident' | 'default' | 'diplomatic' | 'enthusiastic' | 'friendly' | 'prefer_confident' | 'prefer_diplomatic' | 'prefer_enthusiastic' | 'prefer_friendly'",
).describe(
  'Specify the desired tone for your text.\nThe `prefer_` prefix allows falling back to the default tone if the language does not yet support tones.',
)

export type WritingTone = typeof WritingToneSchema.infer

export const UsageBreakdownSchema = type({
  'total_characters?': type('number.integer').describe('Total number of characters used.'),
  'text_translation_characters?': type('number.integer').describe(
    'Number of characters used for text translation.',
  ),
  'document_translation_characters?': type('number.integer').describe(
    'Number of characters used for document translation.',
  ),
  'text_improvement_characters?': type('number.integer').describe(
    'Number of characters used for text improvement.',
  ),
  'speech_to_text_minutes?': type('number').describe(
    'Duration of speech-to-text usage in minutes.',
  ),
}).describe('Breakdown of character usage by category.')

export type UsageBreakdown = typeof UsageBreakdownSchema.infer

export const KeyUsageItemSchema = type({
  'api_key?': type('string').describe('Masked API key identifier.'),
  'api_key_label?': type('string').describe('Label associated with the API key.'),
  'usage?': UsageBreakdownSchema,
}).describe('Usage statistics for a specific API key and optionally a specific date.')

export type KeyUsageItem = typeof KeyUsageItemSchema.infer

export const KeyAndDayUsageItemSchema = type({
  'api_key?': type('string').describe('Masked API key identifier.'),
  'api_key_label?': type('string').describe('Label associated with the API key.'),
  'usage_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The usage date. Only present when group_by is "key_and_day".'),
  'usage?': UsageBreakdownSchema,
}).describe('Usage statistics for a specific API key and optionally a specific date.')

export type KeyAndDayUsageItem = typeof KeyAndDayUsageItemSchema.infer

export const AdminUsageReportDataSchema = type({
  'total_usage?': UsageBreakdownSchema,
  'start_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Start date of the usage report period.'),
  'end_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('End date of the usage report period.'),
  'group_by?': type("'key' | 'key_and_day'").describe('The grouping method used, if any.'),
  'key_usages?': type(KeyUsageItemSchema)
    .array()
    .describe("Usage statistics grouped by key. Present when group_by='key'."),
  'key_and_day_usages?': type(KeyAndDayUsageItemSchema)
    .array()
    .describe("Usage statistics grouped by key and day. Present when group_by='key_and_day'."),
}).describe('Contains the detailed usage statistics for the specified date range.')

export type AdminUsageReportData = typeof AdminUsageReportDataSchema.infer

export const AdminUsageReportSchema = type({
  'usage_report?': AdminUsageReportDataSchema,
}).describe('The response for admin usage statistics.')

export type AdminUsageReport = typeof AdminUsageReportSchema.infer

export const CustomTagBreakdownSchema = type({
  'total_characters?': type('number.integer').describe(
    'Total number of characters used across character-based services. Voice usage is reported in minutes and is not included in this total.\n',
  ),
  'text_translation_characters?': type('number.integer').describe(
    'Number of characters used for text translation.',
  ),
  'text_improvement_characters?': type('number.integer').describe(
    'Number of characters used for text improvement.',
  ),
  'speech_to_text_minutes?': type('number').describe(
    'Duration of speech-to-text usage in minutes.',
  ),
  'speech_to_speech_minutes?': type('number').describe(
    'Duration of speech-to-speech usage in minutes.',
  ),
}).describe('Breakdown of usage by category for a custom tag.')

export type CustomTagBreakdown = typeof CustomTagBreakdownSchema.infer

export const CustomTagUsageItemSchema = type({
  'custom_tag?': type('string').describe('The custom tag identifier.'),
  'usage_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The day the usage was recorded. Only returned when `aggregate_by` is `day`.'),
  'breakdown?': CustomTagBreakdownSchema,
}).describe('Usage statistics for a specific custom tag.')

export type CustomTagUsageItem = typeof CustomTagUsageItemSchema.infer

export const CustomTagUsageReportDataSchema = type({
  'aggregate_by?': type("'period' | 'day'").describe('The aggregation method used.'),
  'start_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Start date of the usage report period.'),
  'end_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('End date of the usage report period.'),
  'next_page?': type('number.integer | null').describe(
    'Cursor for the next page of results. Null if there are no further pages.',
  ),
  'usage?': type(CustomTagUsageItemSchema).array().describe('List of custom tag usage entries.'),
}).describe('Contains the detailed custom tag usage statistics for the specified date range.')

export type CustomTagUsageReportData = typeof CustomTagUsageReportDataSchema.infer

export const CustomTagUsageReportSchema = type({
  'custom_tag_usage_report?': CustomTagUsageReportDataSchema,
}).describe('The response for admin custom tag usage statistics.')

export type CustomTagUsageReport = typeof CustomTagUsageReportSchema.infer

export const InfrastructureErrorResponseSchema = type({
  error: type({ message: type('string').describe('A human-readable description of the error.') }),
}).describe(
  "Error body returned by DeepL's edge infrastructure for failures that occur before a request reaches the API itself. The message is nested under `error`, unlike the application-level `ErrorResponse`. Clients that parse error bodies should handle both shapes.\n",
)

export type InfrastructureErrorResponse = typeof InfrastructureErrorResponseSchema.infer

export const ErrorResponseSchema = type({
  message: type('string').describe('A human-readable description of the error.'),
  'code?': type('string').describe(
    'A machine-readable identifier for the error, when available. Clients should match on this value rather than on `message` when branching on error types.',
  ),
})

export type ErrorResponse = typeof ErrorResponseSchema.infer

export const VoiceTranslateJobSourceContentTypeSchema = type(
  "'audio/mpeg' | 'audio/wav' | 'audio/ogg' | 'audio/flac' | 'audio/mp4' | 'audio/webm'",
).describe('The MIME type of the source audio file.')

export type VoiceTranslateJobSourceContentType =
  typeof VoiceTranslateJobSourceContentTypeSchema.infer

export const JobSourceFileRequestSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The file name of the source audio file.'),
  content_type: VoiceTranslateJobSourceContentTypeSchema,
  content_length: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow((data, ctx) => data <= 1073741824n || ctx.mustBe('at most 1073741824'))
    .describe('The size of the source audio file in bytes. Maximum 1 GB (1,073,741,824 bytes).'),
}).describe('Metadata about the source audio file to be uploaded.')

export type JobSourceFileRequest = typeof JobSourceFileRequestSchema.infer

export const JobSourceFileResponseSchema = type({
  name: type('string').describe('The file name of the source audio file.'),
  content_type: type('string').describe('The MIME type of the source audio file.'),
  content_length: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The size of the source audio file in bytes.'),
}).describe('Metadata about the uploaded source audio file.')

export type JobSourceFileResponse = typeof JobSourceFileResponseSchema.infer

export const VoiceTranslateJobTargetOutputTypeSchema = type
  .enumerated(
    'text/plain',
    'application/x-subrip',
    'audio/opus',
    'audio/flac',
    'audio/pcm;encoding=s16le;rate=16000',
    'audio/pcm;encoding=s16le;rate=24000',
    'audio/pcm;encoding=ulaw;rate=8000',
    'audio/pcm;encoding=alaw;rate=8000',
    'audio/x-matroska;codecs=aac',
    'audio/x-matroska;codecs=flac',
    'audio/x-matroska;codecs=opus',
    'audio/x-matroska;codecs=pcm_s16le;rate=16000',
    'audio/x-matroska;codecs=pcm_s16le;rate=24000',
    'video/mp2t;codecs=aac',
    'video/mp2t;codecs=opus',
    'audio/ogg;codecs=flac',
    'audio/ogg;codecs=opus',
    'audio/webm;codecs=opus',
  )
  .describe('The desired output format for the translation target.')

export type VoiceTranslateJobTargetOutputType = typeof VoiceTranslateJobTargetOutputTypeSchema.infer

export const VoiceTranslateJobParametersRequestSchema = type({
  'source_language?': type(SourceLanguageSchema).and(
    type('unknown').describe(
      'Language of the source audio. If omitted, the language is detected automatically.',
    ),
  ),
}).describe('Processing parameters for the voice translation job.')

export type VoiceTranslateJobParametersRequest =
  typeof VoiceTranslateJobParametersRequestSchema.infer

export const VoiceTranslateJobParametersResponseSchema = type({
  'source_language?': type(SourceLanguageSchema).and(
    type('unknown').describe('Language of the source audio.'),
  ),
}).describe('Processing parameters as applied to the voice translation job.')

export type VoiceTranslateJobParametersResponse =
  typeof VoiceTranslateJobParametersResponseSchema.infer

export const VoiceTranslateJobTargetRequestSchema = type({
  language: TargetLanguageSchema,
  type: VoiceTranslateJobTargetOutputTypeSchema,
}).describe('A translation target specifying the desired output language and format.')

export type VoiceTranslateJobTargetRequest = typeof VoiceTranslateJobTargetRequestSchema.infer

export const VoiceTranslateJobTargetResponseSchema = type({
  language: TargetLanguageSchema,
  type: VoiceTranslateJobTargetOutputTypeSchema,
}).describe('A translation target as recorded on the job.')

export type VoiceTranslateJobTargetResponse = typeof VoiceTranslateJobTargetResponseSchema.infer

export const VoiceTranslateCreateJobRequestSchema = type({
  source_file: JobSourceFileRequestSchema,
  'parameters?': VoiceTranslateJobParametersRequestSchema,
  targets: type(type(VoiceTranslateJobTargetRequestSchema).array())
    .and(type('unknown[] >= 1'))
    .describe('One or more translation targets. Each target produces a separate result.'),
})

export type VoiceTranslateCreateJobRequest = typeof VoiceTranslateCreateJobRequestSchema.infer

export const VoiceTranslateCreateJobResponseSchema = type({
  job_id: type('string.uuid').describe('The unique identifier of the created job.'),
  upload_url: type('string.url').describe(
    'The URL to upload the source audio file to via `PUT` with `Content-Type: application/octet-stream`.\nRequires the `Authorization: DeepL-Signature {signature}` header.\nSee [Upload File](/api-reference/jobs-voice-translate#upload-file) for details.',
  ),
  signature: type('string').describe(
    'A short-lived token used to authorize the file upload. Pass it via the `Authorization` header as `DeepL-Signature {signature}` when uploading to the `upload_url`.',
  ),
  'signed_upload_url?': type('string.url').describe(
    'A pre-signed upload URL that does not require an authorization header. Only present when `?include=signed_url` is specified.',
  ),
})

export type VoiceTranslateCreateJobResponse = typeof VoiceTranslateCreateJobResponseSchema.infer

export const JobUsageSchema = type({
  'storage_used?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Total storage used by this job in bytes, including source and output files.'),
})

export type JobUsage = typeof JobUsageSchema.infer

export const ResultStatusSchema = type(
  "'pending' | 'uploaded' | 'processing' | 'complete' | 'downloaded' | 'failed'",
).describe(
  'The processing status of a target result.\n- `pending`: Job created, awaiting file upload.\n- `uploaded`: File uploaded, awaiting processing.\n- `processing`: Translation in progress.\n- `complete`: Translation complete, result available for download.\n- `downloaded`: Result has been downloaded. Assets are marked for deletion.\n- `failed`: Processing failed. See the `error` field for details.',
)

export type ResultStatus = typeof ResultStatusSchema.infer

export const VoiceTranslateJobTargetResultSchema = type({
  status: ResultStatusSchema,
  'download_url?': type('string.url').describe(
    'The URL to download the translated result via `GET`.\nRequires the `Authorization: DeepL-Signature {signature}` header.\nOnly present when `status` is `complete`.\nSee [Download Result](/api-reference/jobs-voice-translate#download-result) for details.',
  ),
  'signature?': type('string').describe(
    'A short-lived token used to authorize the result download. Only present when `status` is `complete`.',
  ),
  'signed_download_url?': type('string.url').describe(
    'A pre-signed download URL that does not require an authorization header. Only present when `status` is `complete` and `?include=signed_url` is specified.',
  ),
  'error?': ErrorResponseSchema.describe(
    'Details about the processing failure. Only present when `status` is `failed`.',
  ),
}).describe('The processing result for a single translation target.')

export type VoiceTranslateJobTargetResult = typeof VoiceTranslateJobTargetResultSchema.infer

export const VoiceTranslateJobStatusResponseSchema = type({
  job_id: type('string.uuid').describe('The unique identifier of the job.'),
  product: type('string').describe('The product identifier.'),
  operation: type('string').describe('The operation identifier.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the job was created (ISO 8601).'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the job was last updated (ISO 8601).'),
  usage: JobUsageSchema,
  source_file: JobSourceFileResponseSchema,
  parameters: VoiceTranslateJobParametersResponseSchema,
  targets: type(VoiceTranslateJobTargetResponseSchema)
    .array()
    .describe('The translation targets as specified in the create request.'),
  results: type(VoiceTranslateJobTargetResultSchema)
    .array()
    .describe('Per-target processing results, in the same order as the `targets` array.'),
})

export type VoiceTranslateJobStatusResponse = typeof VoiceTranslateJobStatusResponseSchema.infer

export const QualityEvaluationProcessingSchema = type({ job_id: 'string', status: "'processing'" })

export type QualityEvaluationProcessing = typeof QualityEvaluationProcessingSchema.infer

export const QualityEvaluationSpanSchema = type({
  start: type('number.integer').describe(
    'Inclusive start index. A 0-based Unicode code-point offset.',
  ),
  end: type('number.integer').describe('Exclusive end index. A 0-based Unicode code-point offset.'),
}).describe(
  "A half-open `[start, end)` range of Unicode code points within a segment's source or target text. See [Span ranges](/api-reference/quality-evaluations/poll#span-ranges).",
)

export type QualityEvaluationSpan = typeof QualityEvaluationSpanSchema.infer

export const QualityEvaluationAppliedGlossaryTermPairSchema = type({
  source_term: type('string').describe('The source term, as defined in the glossary.'),
  target_term: type('string').describe('The target term, as applied to the translation.'),
  ranges: type(QualityEvaluationSpanSchema)
    .array()
    .describe(
      'Spans in `target` where the target term was applied, using the same convention as `source_spans` and `target_spans`. See [Span ranges](/api-reference/quality-evaluations/poll#span-ranges).',
    ),
}).describe("A glossary term pair that was applied to the segment's translation.")

export type QualityEvaluationAppliedGlossaryTermPair =
  typeof QualityEvaluationAppliedGlossaryTermPairSchema.infer

export const QualityEvaluationIssueSchema = type({
  type: type("'Accuracy' | 'Fluency' | 'Style' | 'Miscellaneous' | 'InternalTQEError'").describe(
    'Top-level category of the issue. See [Type and sub-type values](/api-reference/quality-evaluations/poll#type-and-sub-type-values).',
  ),
  sub_type: type(
    "'Addition' | 'Omission' | 'Mistranslation' | 'Over-translation' | 'Under-translation' | 'Untranslated text' | 'Punctuation' | 'Spelling' | 'Grammar' | 'Grammatical register' | 'Inconsistency' | 'Character encoding' | 'Awkward' | 'Inconsistent style' | 'SegmentTooLarge'",
  ).describe(
    'Finer-grained category within `type`. See [Type and sub-type values](/api-reference/quality-evaluations/poll#type-and-sub-type-values).',
  ),
  severity: type("'Critical' | 'Major' | 'Minor'").describe(
    'How serious the issue is. See [Severity values](/api-reference/quality-evaluations/poll#severity-values).',
  ),
  explanation: type('string').describe('Description of the issue. May span multiple sentences.'),
  source_spans: type(QualityEvaluationSpanSchema)
    .array()
    .describe(
      "Spans on the segment's source text where this issue applies. Empty if no source-side highlight. See [Span ranges](/api-reference/quality-evaluations/poll#span-ranges).",
    ),
  target_spans: type(QualityEvaluationSpanSchema)
    .array()
    .describe(
      "Spans on the segment's target text where this issue applies. Empty if no target-side highlight. See [Span ranges](/api-reference/quality-evaluations/poll#span-ranges).",
    ),
})

export type QualityEvaluationIssue = typeof QualityEvaluationIssueSchema.infer

export const QualityEvaluationSegmentSchema = type({
  segment_index: type('number.integer').describe(
    'Zero-based index of this segment within the document, in reading order.',
  ),
  segment_score: type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .atLeast(0)
    .atMost(100)
    .describe('Quality score for this segment, where 0 is lowest and 100 is highest.'),
  'source?': type('string').describe(
    "The segment's source text as the evaluation read it. `source_spans` are offsets into this text. Omitted when the text is unavailable. See [Segment text](/api-reference/quality-evaluations/poll#segment-text).",
  ),
  'target?': type('string').describe(
    "The segment's translated text as the evaluation read it. `target_spans` are offsets into this text. Omitted when the text is unavailable. See [Segment text](/api-reference/quality-evaluations/poll#segment-text).",
  ),
  'applied_glossary_term_pairs?': type(QualityEvaluationAppliedGlossaryTermPairSchema)
    .array()
    .describe(
      'Glossary term pairs applied to this segment when the document was translated, so you can tell which customizations were in play where an issue was reported. Omitted when no term pair was applied.',
    ),
  errors: type(QualityEvaluationIssueSchema)
    .array()
    .describe('Quality issues identified in this segment. Empty if no issues were found.'),
})

export type QualityEvaluationSegment = typeof QualityEvaluationSegmentSchema.infer

export const QualityEvaluationDoneSchema = type({
  job_id: 'string',
  status: "'done'",
  segments: type(QualityEvaluationSegmentSchema)
    .array()
    .describe('One entry per evaluated segment of the document, in reading order.'),
})

export type QualityEvaluationDone = typeof QualityEvaluationDoneSchema.infer

export const QualityEvaluationFailedSchema = type({
  job_id: 'string',
  status: "'error'",
  error: type({
    code: type('string').describe(
      'Machine-readable error code. Currently always `evaluation_failed`.',
    ),
    message: type('string').describe('Error message.'),
  }),
})

export type QualityEvaluationFailed = typeof QualityEvaluationFailedSchema.infer

export const QualityEvaluationApiErrorSchema = type({
  message: type('string').describe('Error message.'),
})

export type QualityEvaluationApiError = typeof QualityEvaluationApiErrorSchema.infer

export const CustomReportingTagParamsSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
)
export const DocumentIDParamsSchema = type('string')
export const VoiceTranslateJobIdParamParamsSchema = type('string.uuid')
export const VoiceTranslateJobIncludeParamParamsSchema = type('unknown')
  .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
  .to("'signed_url'[]")
export const GlossaryIDParamsSchema = type('string')
export const SpokenTermsIDParamsSchema = type('string')
export const SourceLanguageParamsSchema = SourceLanguageSchema
export const TargetLanguageParamsSchema = TargetLanguageSchema

export const XTraceIDHeaderSchema = type('string')

export const AuthHeaderSecurityScheme = {
  type: 'apiKey',
  description:
    'Authentication with `Authorization` header and `DeepL-Auth-Key` authentication scheme. Example: `DeepL-Auth-Key <api-key>`\n',
  name: 'Authorization',
  in: 'header',
  'x-default': 'DeepL-Auth-Key ',
}

export const VoiceTranslateJobBadRequestResponse = {
  description: 'Bad request. Check the error message and request parameters.',
  content: {
    'application/json': {
      schema: ErrorResponseSchema,
      example: { message: '/targets/0/type: Value is not valid' },
    },
  },
}
export const BadRequestResponse = {
  description: 'Bad request. Please check error message and your parameters.',
  content: { 'application/json': { schema: ErrorResponseSchema } },
}
export const BadRequestGlossariesResponse = {
  description: 'Bad request. Please check error message and your parameters.',
  content: {
    'application/json': {
      schema: type({
        'message?': type('string').describe('Generic description of the error.'),
        'detail?': type('string').describe('More specific description of the error.'),
      }),
      example: {
        message: 'Invalid glossary entries provided',
        detail:
          'Key with the index 1 (starting at position 13) duplicates key with the index 0 (starting at position 0)',
      },
    },
  },
}
export const UnauthorizedResponse = {
  description:
    'Authorization failed. Please supply a valid `DeepL-Auth-Key` via the `Authorization` header.',
  content: { 'application/json': { schema: ErrorResponseSchema } },
}
export const ForbiddenResponse = {
  description:
    'Authorization failed. Please supply a valid `DeepL-Auth-Key` via the `Authorization` header.',
  content: { 'application/json': { schema: ErrorResponseSchema } },
}
export const ForbiddenScopedResponse = {
  description:
    'Authorization failed. Please supply a valid `DeepL-Auth-Key` via the `Authorization` header. This error is also returned when the API key is scoped but does not include the scope required for this endpoint.',
  content: { 'application/json': { schema: ErrorResponseSchema } },
}
export const ForbiddenGlossariesResponse = {
  description:
    'Forbidden. The access to the requested resource is denied, because of insufficient access rights. This error is also returned when the API key is scoped but does not include the scope required for this endpoint.',
  content: { 'application/json': { schema: ErrorResponseSchema } },
}
export const NotFoundResponse = {
  description: 'The requested resource could not be found.',
  content: { 'application/json': { schema: ErrorResponseSchema } },
}
export const NotFound404DocTransDownloadResponse = {
  description:
    'Trying to download a document using a non-existing document ID or the wrong document key will result in a 404 error. As stated above, documents can only be downloaded once before they are deleted from the server and their document ID is invalidated.',
  content: {
    'application/json': {
      schema: DocumentTranslationErrorSchema,
      examples: { NotFound: { summary: 'Not Found', value: { message: 'Document not found' } } },
    },
  },
}
export const PayloadTooLargeResponse = {
  description: 'The request size exceeds the limit.',
  content: { 'application/json': { schema: ErrorResponseSchema } },
}
export const URITooLongResponse = {
  description:
    'The request URL is too long. You can avoid this error by using a POST request instead of a GET request, and sending the parameters in the HTTP body.',
  content: {
    'application/json': { schema: type(ErrorResponseSchema).or(InfrastructureErrorResponseSchema) },
  },
}
export const UnsupportedMediaTypeGlossariesResponse = {
  description: 'The requested entries format specified in the `Accept` header is not supported.',
  content: { 'application/json': { schema: ErrorResponseSchema } },
}
export const TooManyRequestsResponse = {
  description: 'Too many requests. Please wait and resend your request.',
  content: { 'application/json': { schema: ErrorResponseSchema } },
}
export const QuotaExceededResponse = {
  description: 'Quota exceeded. The character limit has been reached.',
  content: { 'application/json': { schema: ErrorResponseSchema } },
}
export const QuotaExceededGlossariesResponse = {
  description: 'Quota exceeded. Too many requests were made to the glossary endpoints recently.',
  content: { 'application/json': { schema: ErrorResponseSchema } },
}
export const BadRequestSpokenTermsResponse = {
  description: 'Bad request. Please check error message and your parameters.',
  content: {
    'application/json': { schema: ErrorResponseSchema, example: { message: 'Bad request' } },
  },
}
export const ForbiddenSpokenTermsResponse = {
  description: 'Forbidden. Authorization failed or feature not available for your plan.',
  content: {
    'application/json': {
      schema: ErrorResponseSchema,
      example: {
        message: 'Forbidden. Authorization failed or feature not available for your plan.',
      },
    },
  },
}
export const QuotaExceededSpokenTermsResponse = {
  description: 'Quota exceeded. Spoken Terms collection limit reached for your plan.',
  content: {
    'application/json': {
      schema: ErrorResponseSchema,
      example: { message: 'Spoken Terms quota exhausted' },
    },
  },
}
export const UnsupportedMediaTypeResponse = {
  description:
    'Unsupported Media Type. Must be application/json or application/x-www-form-urlencoded.',
  content: {
    'application/json': {
      schema: ErrorResponseSchema,
      example: { message: 'Unsupported Content-Type' },
    },
  },
}
export const InternalServerErrorResponse = {
  description: 'Internal error.',
  content: {
    'application/json': { schema: type(ErrorResponseSchema).or(InfrastructureErrorResponseSchema) },
  },
}
export const ServiceUnavailableResponse = {
  description: 'Resource currently unavailable. Try again later.',
  content: {
    'application/json': { schema: type(ErrorResponseSchema).or(InfrastructureErrorResponseSchema) },
  },
}
export const ServiceUnavailable503DocTransDownloadResponse = {
  description:
    "A 503 result will be returned if the user tries to download a translated document that is currently being processed and is not yet ready for download.\nPlease make sure to check that the document status is 'done' before trying to send a download request.",
  content: {
    'application/json': {
      schema: DocumentTranslationErrorSchema,
      examples: {
        AlreadyDownloaded: {
          summary: 'Already Downloaded',
          value: { message: 'Document already downloaded' },
        },
      },
    },
  },
}

export const getV2AdminAnalyticsHandler = defineHandler({
  query: {
    '~standard': type({
      start_date: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      end_date: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'group_by?': "'key' | 'key_and_day'",
    })['~standard'],
  },
  response: { '~standard': AdminUsageReportSchema['~standard'] },
})

export const getV2AdminAnalyticsCustomTagsHandler = defineHandler({
  query: {
    '~standard': type({
      start_date: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      end_date: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'aggregate_by?': "'period' | 'day'",
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': CustomTagUsageReportSchema['~standard'] },
})

export const getV2AdminDeveloperKeysHandler = defineHandler({
  response: { '~standard': type(ApiKeySchema).array()['~standard'] },
})

export const postV2AdminDeveloperKeysHandler = defineHandler({
  json: { '~standard': type({ 'label?': ApiKeyLabelSchema })['~standard'] },
  response: { '~standard': ApiKeySchema['~standard'] },
})

export const putV2AdminDeveloperKeysDeactivateHandler = defineHandler({
  json: { '~standard': type({ key_id: ApiKeyIdSchema })['~standard'] },
  response: { '~standard': ApiKeySchema['~standard'] },
})

export const putV2AdminDeveloperKeysLabelHandler = defineHandler({
  json: {
    '~standard': type({ key_id: ApiKeyIdSchema, label: type('string').describe('API key label.') })[
      '~standard'
    ],
  },
  response: { '~standard': ApiKeySchema['~standard'] },
})

export const putV2AdminDeveloperKeysLimitsHandler = defineHandler({
  json: {
    '~standard': type({
      key_id: ApiKeyIdSchema,
      'characters?': ApiKeyUsageCharactersSchema,
      'speech_to_text_milliseconds?': ApiKeyUsageSpeechToTextMillisecondsSchema,
      'speech_to_speech_milliseconds?': ApiKeyUsageSpeechToSpeechMillisecondsSchema,
    })['~standard'],
  },
  response: { '~standard': ApiKeySchema['~standard'] },
})

export const postV2TranslateHandler = defineHandler({
  header: {
    '~standard': type({
      'x-deepl-reporting-tag?': type('string').narrow(
        (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
      ),
    })['~standard'],
  },
  form: {
    '~standard': type({
      text: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]')
        .describe(
          'Text to be translated. Only UTF-8-encoded plain text is supported. The parameter may be specified many times in a single request, within the request size limit (128KiB). Translations are returned in the same order as they are requested. Each text in the array is translated independently — texts do not share context with each other.',
        ),
      'source_lang?': SourceLanguageSchema,
      target_lang: TargetLanguageSchema,
      'context?': ContextSchema,
      'show_billed_characters?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'When true, the response will include the billed_characters parameter, giving the\nnumber of characters from the request that will be counted by DeepL for billing purposes.',
        ),
      'split_sentences?': SplitSentencesOptionSchema,
      'preserve_formatting?': PreserveFormattingOptionStrSchema,
      'formality?': FormalitySchema,
      'model_type?': ModelTypeSchema,
      'glossary_id?': type('string').describe(
        'Specify the glossary to use for the translation. The glossary needs a dictionary for the\nlanguage pair of the request.\n\nIf `source_lang` is omitted, DeepL detects the source language and uses the dictionary for\nthe detected language pair. The request returns a `400` if the glossary has no dictionary\nfor that pair.\n\nCannot be used together with `glossary_ids`.',
      ),
      'glossary_ids?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string[]').and(type('unknown[] <= 5')),
        )
        .describe(
          "Comma-separated list of up to 5 glossary IDs to use for the translation. Each glossary's matching terms are applied to the translation. May also be sent as a repeated parameter.\n\nEvery listed glossary must contain a dictionary for the requested language pair.\n\nIf `source_lang` is omitted, DeepL detects the source language and every listed glossary must\ncontain a dictionary for the detected language pair. A single glossary without a matching\ndictionary returns a `400` for the whole request.\n\nCannot be used together with `glossary_id`.",
        ),
      'translation_memory_id?': TranslationMemoryIdSchema,
      'translation_memory_threshold?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 100')
        .describe(
          'The minimum matching percentage required for a translation memory segment to be applied (recommended to be 75% or higher). A value below 50 is treated as 50.',
        ),
      'style_profile_id?': type('string.uuid').describe(
        "Translate with a [style profile](/api-reference/style-profiles/list-all-style-profiles): its glossaries,\nstyle rule lists and translation memories through one ID. The profile is applied per text once the\nsource language is known: the glossaries with a dictionary for the text's language pair, the style\nrule list for the target language, and the translation memories whose source language matches the\ntext. A component that does not fit a text's language pair is left out for that text; this is not an\nerror.\n\nCannot be combined with `glossary_id`, `glossary_ids`, `style_id`, `translation_memory_id`,\n`translation_memory_threshold` or `custom_instructions`. A request that combines them is rejected\nwith `400 Bad Request`. A style profile that does not exist or that your account cannot access is\nrejected with `404 Not Found`.",
      ),
      'tag_handling?': TagHandlingOptionSchema,
      'outline_detection?': OutlineDetectionOptionStrSchema,
      'enable_beta_languages?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('This parameter is maintained for backward compatibility and has no effect.'),
      'non_splitting_tags?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]')
        .describe('Comma-separated list of XML tags which never split sentences.'),
      'splitting_tags?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]')
        .describe('Comma-separated list of XML tags which always cause splits.'),
      'ignore_tags?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]')
        .describe('Comma-separated list of XML tags that indicate text not to be translated.'),
    })['~standard'],
  },
  json: {
    '~standard': type({
      text: type('string[]').describe(
        'Text to be translated. Only UTF-8-encoded plain text is supported. The parameter may be specified\nmany times in a single request, within the request size limit (128KiB). Translations are returned\nin the same order as they are requested. Each text in the array is translated independently — texts\ndo not share context with each other.',
      ),
      'source_lang?': SourceLanguageSchema,
      target_lang: TargetLanguageSchema,
      'context?': ContextSchema,
      'show_billed_characters?': ShowBilledCharactersSchema,
      'split_sentences?': SplitSentencesOptionSchema,
      'preserve_formatting?': PreserveFormattingOptionSchema,
      'formality?': FormalitySchema,
      'model_type?': ModelTypeSchema,
      'glossary_id?': type('string').describe(
        'Specify the glossary to use for the translation. The glossary needs a dictionary for the\nlanguage pair of the request.\n\nIf `source_lang` is omitted, DeepL detects the source language and uses the dictionary for\nthe detected language pair. The request returns a `400` if the glossary has no dictionary\nfor that pair.\n\nCannot be used together with `glossary_ids`.',
      ),
      'glossary_ids?': type('string[]')
        .and(type('unknown[] <= 5'))
        .describe(
          "Specify up to 5 glossaries to use for the translation, as an array of glossary IDs. Each glossary's matching terms are applied to the translation.\n\nEvery listed glossary must contain a dictionary for the requested language pair.\n\nIf `source_lang` is omitted, DeepL detects the source language and every listed glossary must\ncontain a dictionary for the detected language pair. A single glossary without a matching\ndictionary returns a `400` for the whole request.\n\nCannot be used together with `glossary_id`.",
        ),
      'style_id?': type('string').describe(
        'Specify the [style rule list](/docs/customize/using-style-rules) to use for the translation.\n\n**Important:** The target language has to match the language of the style rule list. A list\ncreated for a root language (for example `en`) applies to that language and all of its variants\n(`EN-GB`, `EN-US`). A list created for a variant (for example `en-GB`) applies only when\n`target_lang` is that variant.\n\nAll `model_type` values are supported.',
      ),
      'translation_memory_id?': TranslationMemoryIdSchema,
      'translation_memory_threshold?': TranslationMemoryThresholdSchema,
      'custom_instructions?': type('string[]').describe(
        'Specify a list of instructions to customize the translation behavior. Up to 10 custom instructions can be specified, each with a maximum of 300 characters.',
      ),
      'style_profile_id?': type('string.uuid').describe(
        "Translate with a [style profile](/api-reference/style-profiles/list-all-style-profiles): its glossaries,\nstyle rule lists and translation memories through one ID. The profile is applied per text once the\nsource language is known: the glossaries with a dictionary for the text's language pair, the style\nrule list for the target language, and the translation memories whose source language matches the\ntext. A component that does not fit a text's language pair is left out for that text; this is not an\nerror.\n\nCannot be combined with `glossary_id`, `glossary_ids`, `style_id`, `translation_memory_id`,\n`translation_memory_threshold` or `custom_instructions`. A request that combines them is rejected\nwith `400 Bad Request`. A style profile that does not exist or that your account cannot access is\nrejected with `404 Not Found`.",
      ),
      'tag_handling?': TagHandlingOptionSchema,
      'tag_handling_version?': TagHandlingVersionOptionSchema,
      'outline_detection?': OutlineDetectionOptionSchema,
      'enable_beta_languages?': type('boolean').describe(
        'This parameter is maintained for backward compatibility and has no effect.',
      ),
      'non_splitting_tags?': type('string[]').describe(
        'Comma-separated list of XML tags which never split sentences.',
      ),
      'splitting_tags?': type('string[]').describe(
        'Comma-separated list of XML tags which always cause splits.',
      ),
      'ignore_tags?': type('string[]').describe(
        'Comma-separated list of XML tags that indicate text not to be translated.',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'translations?': type(
        type(
          type({
            'detected_source_language?': type('string').describe(
              'The language detected in the source text. It reflects the value of the `source_lang` parameter, when specified.',
            ),
            'text?': type('string').describe('The translated text.'),
            'billed_characters?': type('number.integer').describe(
              'Number of characters counted by DeepL for billing purposes. Only present if the show_billed_characters parameter is set to true.',
            ),
            'model_type_used?': type('string').describe(
              'Indicates the translation model used. Only present if model_type parameter is included in the request.',
            ),
            'tag_handling_version?': type("'v2' | 'v1'").describe(
              "The version of the tag handling algorithm used for the translation. Only present when the `tag_handling` parameter (`xml` or `html`) is set. If you don't specify `tag_handling_version`, this shows the default that was applied.",
            ),
          }),
        ).array(),
      ).and(type('unknown[] >= 1')),
    })['~standard'],
  },
})

export const postV2DocumentHandler = defineHandler({
  form: {
    '~standard': type({
      'source_lang?': SourceLanguageSchema,
      target_lang: TargetLanguageSchema,
      file: type('File').describe(
        "The document file to be translated. The file name should be included in this part's content disposition. As an alternative, the filename parameter can be used. The following file types and extensions are supported:\n  * `docx` - Microsoft Word Document\n  * `pptx` - Microsoft PowerPoint Document\n  * `xlsx` - Microsoft Excel Document\n  * `xlsm` - Microsoft Excel Macro-Enabled Workbook\n  * `pdf` - Portable Document Format\n  * `htm / html` - HTML Document\n  * `txt` - Plain Text Document\n  * `xlf / xliff` - XLIFF Document (versions 1.2, 2.0, and 2.1)\n  * `srt` - SRT Document\n  * `vtt` - WebVTT Subtitle Document\n  * `idml` - Adobe InDesign Markup Language\n  * `xml` - XML Document\n  * `json` - JSON Document\n  * `yaml / yml` - YAML Document\n  * `properties` - Java Properties Document\n  * `strings` - iOS/macOS Strings Document\n  * `md / markdown` - Markdown Document\n  * `dita` - DITA topic (Darwin Information Typing Architecture)\n  * `mif` - Adobe FrameMaker Interchange Format\n  * `zip` - SCORM Package (e-learning content)\n  * `odt` - OpenDocument Text Document\n  * `rtf` - Rich Text Format Document\n  * `resx` - .NET Resource Document\n  * `jpeg` / `jpg` / `png` - Image",
      ),
      'filename?': type('string').describe(
        "The name of the uploaded file. Can be used as an alternative to including the file name in the file part's content disposition.",
      ),
      'output_format?': type('string').describe(
        'File extension of desired format of translated file, for example: `docx`. If unspecified, by default the translated file will be in the same format as the input file.\n',
      ),
      'input_conversion_options?': type('string').describe(
        'Comma-separated list of `key:value` conversion options, prefixed with a version, that control how the input document is converted before translation. For example: `version:1,suppress-image-types:all`.\n\nSupported keys:\n\n  * `suppress-image-types` - Leaves the specified types of images embedded in the document untranslated. The value is a hyphen-separated list of image content types (for example `logo-photo` suppresses logos and photos), or `all` to suppress every embedded image. Recognized image content types: `logo`, `icon`, `decorative`, `barcode`, `formula`, `signature`, `handwriting`, `stamp`, `screenshot`, `diagram`, `chart`, `photo`, `illustration`, `comic`, `music`, `infographic`, `table`, `text`, `other`, `unknown`. Only `pptx` documents support this key.\n  * `json-placeholders` - Controls how brace-delimited placeholders in `json` string values are handled. `protect` (the default) keeps identifier-shaped placeholders such as `{stars}` or `{{userName}}` verbatim so they are not translated; `translate` translates them along with the surrounding text. ICU MessageFormat skeletons such as `{count, plural, one {# item} other {# items}}` are always protected, with only the branch text translated, in both modes. Multi-word groups such as `{see note}` are treated as translatable text in both modes.\n\nFor other file types this parameter is ignored. Unrecognized keys are ignored.',
      ),
      'formality?': FormalitySchema,
      'glossary_id?': type('string').describe(
        'A unique ID assigned to a glossary. To check glossary support for a language pair, call `GET /v3/languages?resource=translate_document` and verify the `glossary` feature key is present on both the source and target language.\n\nRequires the `source_lang` parameter. The request returns a `400` if `source_lang` is omitted.\n\nCannot be used together with `glossary_ids`.',
      ),
      'glossary_ids?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string[]').and(type('unknown[] <= 5')),
        )
        .describe(
          "Comma-separated list of up to 5 glossary IDs to use for the translation. Each glossary's matching terms are applied to the translated document. May also be sent as a repeated parameter.\n\nEvery listed glossary must contain a dictionary for the requested language pair.\n\nRequires the `source_lang` parameter. The request returns a `400` if `source_lang` is omitted.\n\nCannot be used together with `glossary_id`.",
        ),
      'style_id?': type('string').describe(
        'Specify the [style rule list](/docs/customize/using-style-rules) to use for the translation.\n\n**Important:** The target language has to match the language of the style rule list. A list\ncreated for a root language (for example `en`) applies to that language and all of its variants\n(`EN-GB`, `EN-US`). A list created for a variant (for example `en-GB`) applies only when\n`target_lang` is that variant.',
      ),
      'translation_memory_id?': TranslationMemoryIdSchema,
      'translation_memory_threshold?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 100')
        .describe(
          'The minimum matching percentage required for a translation memory segment to be applied (recommended to be 75% or higher). A value below 50 is treated as 50.',
        ),
      'custom_instructions?': type('string').describe(
        'Specify a list of instructions to customize the translation behavior, as a JSON array of strings, for example `["Use a friendly, diplomatic tone"]`. Up to 10 custom instructions can be specified, each with a maximum of 300 characters.\n\nRejected with `400` before the upload is accepted if the value is not a JSON array of strings or exceeds these limits.',
      ),
      'style_profile_id?': type('string.uuid').describe(
        "Translate with a [style profile](/api-reference/style-profiles/list-all-style-profiles): its glossaries,\nstyle rule lists and translation memories through one ID. The profile is applied once the\ndocument's source language is known: the glossaries with a dictionary for the language pair, the\nstyle rule list for the target language, and the translation memories whose source language matches\nthe document. A component that does not fit the language pair is left out; this is not an error.\n\nCannot be combined with `glossary_id`, `glossary_ids`, `style_id`, `translation_memory_id`,\n`translation_memory_threshold` or `custom_instructions`. A request that combines them is rejected\nwith `400 Bad Request`.\nA style profile that does not exist or that your account cannot access is not rejected at upload:\nthe document status reports an error with the message `Style profile not found.`.",
      ),
      'enable_watermark?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'When `true`, adds a "Translated by DeepL" watermark to the translated document.\n\nOnly supported for `docx` and `pdf` output. For all other output formats the parameter is ignored and the document is returned without a watermark.',
        ),
      'enable_quality_evaluation?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          '(beta) When `true`, DeepL also evaluates the finished translation and returns a `quality_evaluation_job_id`. Poll [`GET /v1/quality-evaluations/{job_id}`](/api-reference/quality-evaluations/poll) with it for a per-segment report of translation issues. The translation itself is unaffected.\n\n**Important:** Available to select customers; contact your customer success manager to enable it. Supported for `docx`, `pptx`, `pdf`, `srt`, `idml`, `xml`, `dita`, `mif`, and XLIFF 2.1 uploads, and for the [supported language pairs](/api-reference/quality-evaluations/poll#supported-language-pairs) only.\n\nRejected before the upload is accepted: `403` if quality evaluation is not enabled for the account, `400` for an ineligible file type, an unsupported language pair, or a value other than `true` or `false`.',
        ),
      'enable_beta_languages?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('This parameter is maintained for backward compatibility and has no effect.'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'document_id?': type('string').describe(
        'A unique ID assigned to the uploaded document and the translation process. Must be used when referring to this particular document in subsequent API requests.',
      ),
      'document_key?': type('string').describe(
        'A unique key that is used to encrypt the uploaded document as well as the resulting translation on the server side. Must be provided with every subsequent API request regarding this particular document.',
      ),
      'quality_evaluation_job_id?': type('string').describe(
        '(beta) A unique ID assigned to the quality evaluation. Returned only when the request set `enable_quality_evaluation=true`. Use it to retrieve the report from [`GET /v1/quality-evaluations/{job_id}`](/api-reference/quality-evaluations/poll).',
      ),
    })['~standard'],
  },
})

export const postV2DocumentDocumentIdHandler = defineHandler({
  param: { '~standard': type({ document_id: 'string' })['~standard'] },
  form: { '~standard': DocumentKeySchema['~standard'] },
  json: { '~standard': DocumentKeySchema['~standard'] },
  response: {
    '~standard': type({
      document_id: type('string').describe(
        'A unique ID assigned to the uploaded document and the requested translation process. The same ID that was used when requesting the translation status.',
      ),
      status: type("'queued' | 'translating' | 'done' | 'error'").describe(
        'A short description of the state the document translation process is currently in. Possible values are:\n * `queued` - the translation job is waiting in line to be processed\n * `translating` - the translation is currently ongoing\n * `done` - the translation is done and the translated document is ready for download\n * `error` - an irrecoverable error occurred while translating the document',
      ),
      'seconds_remaining?': type('number.integer').describe(
        'Estimated number of seconds until the translation is done.\nThis parameter is only included while `status` is `"translating"`.',
      ),
      'billed_characters?': type('number.integer').describe(
        'The number of characters billed to your account. The characters will only be billed after a successful download request.',
      ),
      'error_message?': type('string').describe(
        'A short description of the error, if available.\nNote that the content is subject to change.\nThis parameter may be included if an error occurred during translation.',
      ),
    })['~standard'],
  },
})

export const postV2DocumentDocumentIdResultHandler = defineHandler({
  param: { '~standard': type({ document_id: 'string' })['~standard'] },
  form: { '~standard': DocumentKeySchema['~standard'] },
  json: { '~standard': DocumentKeySchema['~standard'] },
})

export const getV2GlossaryLanguagePairsHandler = defineHandler({
  response: {
    '~standard': type({
      'supported_languages?': type(
        type({
          source_lang: type('string').describe(
            'The language in which the source texts in the glossary are specified.',
          ),
          target_lang: type('string').describe(
            'The language in which the target texts in the glossary are specified.',
          ),
        }),
      )
        .array()
        .describe('The list of supported languages'),
    })['~standard'],
  },
})

export const getV2GlossariesHandler = defineHandler({
  response: {
    '~standard': type({ 'glossaries?': type(MonolingualGlossarySchema).array() })['~standard'],
  },
})

export const postV2GlossariesHandler = defineHandler({
  form: { '~standard': CreateGlossaryParametersSchema['~standard'] },
  json: { '~standard': CreateGlossaryParametersSchema['~standard'] },
  response: { '~standard': MonolingualGlossarySchema['~standard'] },
})

export const getV2GlossariesGlossaryIdHandler = defineHandler({
  param: { '~standard': type({ glossary_id: 'string' })['~standard'] },
  response: { '~standard': MonolingualGlossarySchema['~standard'] },
})

export const deleteV2GlossariesGlossaryIdHandler = defineHandler({
  param: { '~standard': type({ glossary_id: 'string' })['~standard'] },
})

export const getV2GlossariesGlossaryIdEntriesHandler = defineHandler({
  param: { '~standard': type({ glossary_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'accept?': 'string' })['~standard'] },
})

export const postV2WriteRephraseHandler = defineHandler({
  form: {
    '~standard': type({
      text: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]')
        .describe(
          'Text to be improved. Only UTF-8-encoded plain text is supported. Improvements are returned in the same order as they are requested.',
        ),
      'target_lang?': TargetLanguageWriteSchema,
      'writing_style?': WritingStyleSchema,
      'tone?': WritingToneSchema,
    })['~standard'],
  },
  json: {
    '~standard': type({
      text: type('string[]').describe(
        'Text to be improved. Only UTF-8-encoded plain text is supported. Improvements are returned in the same order as they are requested.',
      ),
      'target_lang?': TargetLanguageWriteSchema,
      'writing_style?': WritingStyleSchema,
      'tone?': WritingToneSchema,
    })['~standard'],
  },
  response: {
    '~standard': type({
      'improvements?': type(
        type(
          type({
            'detected_source_language?': type('string').describe(
              'The language detected in the source text.',
            ),
            'target_language?': type('string').describe(
              'The target language specified by the request.',
            ),
            'text?': type('string').describe('The improved text.'),
          }),
        ).array(),
      ).and(type('unknown[] >= 1')),
    })['~standard'],
  },
})

export const postV2WriteCorrectHandler = defineHandler({
  form: {
    '~standard': type({
      text: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]')
        .describe(
          'Text to be corrected. Only UTF-8-encoded plain text is supported. Corrections are returned in the same order as they are requested.',
        ),
      'target_lang?': TargetLanguageWriteSchema,
    })['~standard'],
  },
  json: {
    '~standard': type({
      text: type('string[]').describe(
        'Text to be corrected. Only UTF-8-encoded plain text is supported. Corrections are returned in the same order as they are requested.',
      ),
      'target_lang?': TargetLanguageWriteSchema,
    })['~standard'],
  },
  response: {
    '~standard': type({
      'improvements?': type(
        type(
          type({
            'detected_source_language?': type('string').describe(
              'The language detected in the source text.',
            ),
            'target_language?': type('string').describe(
              'The target language specified by the request.',
            ),
            'text?': type('string').describe('The corrected text.'),
          }),
        ).array(),
      ).and(type('unknown[] >= 1')),
    })['~standard'],
  },
})

export const getV2UsageHandler = defineHandler({
  response: { '~standard': UsageResponseSchema['~standard'] },
})

export const getV2LanguagesHandler = defineHandler({
  query: { '~standard': type({ 'type?': "'source' | 'target'" })['~standard'] },
  response: {
    '~standard': type(
      type({
        language: type('string').describe('The language code of the given language.'),
        name: type('string').describe('Name of the language in English.'),
        'supports_formality?': type('boolean').describe(
          'Denotes formality support in case of a target language listing.',
        ),
      }),
    ).array()['~standard'],
  },
})

export const getV3GlossariesHandler = defineHandler({
  response: {
    '~standard': type({ 'glossaries?': type(MultilingualGlossarySchema).array() })['~standard'],
  },
})

export const postV3GlossariesHandler = defineHandler({
  form: {
    '~standard': type({
      name: type('string').describe('Name to be associated with the glossary.'),
      dictionaries: type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              'source_lang?': GlossarySourceLanguageSchema,
              'target_lang?': MultilingualGlossaryTargetLanguageSchema,
              'entries?': GlossaryEntriesSchema,
              'entries_format?': GlossaryEntriesFormatSchema,
              'entry_count?': type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              }),
            }).describe(
              'A dictionary contained in a multilingual glossary. Each dictionary contains the mapping of source terms to target language terms.',
            ),
          ).array(),
        )
        .describe('Dictionaries to populate the glossary with.'),
    })['~standard'],
  },
  json: { '~standard': CreateMultilingualGlossaryParametersSchema['~standard'] },
  response: { '~standard': MultilingualGlossarySchema['~standard'] },
})

export const getV3GlossariesGlossaryIdHandler = defineHandler({
  param: { '~standard': type({ glossary_id: 'string' })['~standard'] },
  response: { '~standard': MultilingualGlossarySchema['~standard'] },
})

export const deleteV3GlossariesGlossaryIdHandler = defineHandler({
  param: { '~standard': type({ glossary_id: 'string' })['~standard'] },
})

export const patchV3GlossariesGlossaryIdHandler = defineHandler({
  param: { '~standard': type({ glossary_id: 'string' })['~standard'] },
  form: {
    '~standard': type({
      'name?': GlossaryIdSchema,
      'dictionaries?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              'source_lang?': GlossarySourceLanguageSchema,
              'target_lang?': MultilingualGlossaryTargetLanguageSchema,
              'entries?': GlossaryEntriesSchema,
              'entries_format?': GlossaryEntriesFormatSchema,
              'entry_count?': type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              }),
            }).describe(
              'A dictionary contained in a multilingual glossary. Each dictionary contains the mapping of source terms to target language terms.',
            ),
          ).array(),
        )
        .describe(
          'Dictionaries to edit the glossary with. Currently only supports 0 or 1 dictionaries in the array.',
        ),
    })['~standard'],
  },
  json: { '~standard': PatchMultilingualGlossaryParametersSchema['~standard'] },
  response: { '~standard': MultilingualGlossarySchema['~standard'] },
})

export const getV3GlossariesGlossaryIdEntriesHandler = defineHandler({
  param: { '~standard': type({ glossary_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      source_lang: GlossarySourceLanguageSchema,
      target_lang: MultilingualGlossaryTargetLanguageSchema,
    })['~standard'],
  },
  response: {
    '~standard': type({
      'dictionaries?': type(MultilingualGlossaryEntriesSchema)
        .array()
        .describe(
          'The dictionaries of the glossary, each with its entries in the requested format.',
        ),
    })['~standard'],
  },
})

export const putV3GlossariesGlossaryIdDictionariesHandler = defineHandler({
  param: { '~standard': type({ glossary_id: 'string' })['~standard'] },
  json: { '~standard': MultilingualGlossaryEntriesSchema['~standard'] },
  response: { '~standard': MultilingualGlossaryEntriesInformationSchema['~standard'] },
})

export const deleteV3GlossariesGlossaryIdDictionariesHandler = defineHandler({
  param: { '~standard': type({ glossary_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      source_lang: GlossarySourceLanguageSchema,
      target_lang: MultilingualGlossaryTargetLanguageSchema,
    })['~standard'],
  },
})

export const getV3SpokenTermsHandler = defineHandler({
  response: {
    '~standard': type({ 'spoken_terms?': type(SpokenTermsSchema).array() })['~standard'],
  },
})

export const postV3SpokenTermsHandler = defineHandler({
  form: {
    '~standard': type({
      name: type('string')
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe('Name for the Spoken Terms collection.'),
      term_lists: type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(SpokenTermsListInputSchema).array(),
        )
        .describe('Array of term lists, one per language.'),
    })['~standard'],
  },
  json: { '~standard': CreateSpokenTermsParametersSchema['~standard'] },
  response: { '~standard': SpokenTermsSchema['~standard'] },
})

export const getV3SpokenTermsSpokenTermsIdHandler = defineHandler({
  param: { '~standard': type({ spoken_terms_id: 'string' })['~standard'] },
  response: { '~standard': SpokenTermsSchema['~standard'] },
})

export const deleteV3SpokenTermsSpokenTermsIdHandler = defineHandler({
  param: { '~standard': type({ spoken_terms_id: 'string' })['~standard'] },
})

export const patchV3SpokenTermsSpokenTermsIdHandler = defineHandler({
  param: { '~standard': type({ spoken_terms_id: 'string' })['~standard'] },
  form: {
    '~standard': type({
      'name?': type('string')
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe('New name for the Spoken Terms collection.'),
      'term_lists?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(SpokenTermsListInputSchema).array(),
        )
        .describe('Term lists to merge with existing lists.'),
    })['~standard'],
  },
  json: { '~standard': PatchSpokenTermsParametersSchema['~standard'] },
  response: { '~standard': SpokenTermsSchema['~standard'] },
})

export const getV3SpokenTermsSpokenTermsIdEntriesHandler = defineHandler({
  param: { '~standard': type({ spoken_terms_id: 'string' })['~standard'] },
  query: { '~standard': type({ lang: 'string' })['~standard'] },
  response: { '~standard': SpokenTermsEntriesSchema['~standard'] },
})

export const putV3SpokenTermsSpokenTermsIdTermListsHandler = defineHandler({
  param: { '~standard': type({ spoken_terms_id: 'string' })['~standard'] },
  form: { '~standard': PutSpokenTermsListParametersSchema['~standard'] },
  json: { '~standard': PutSpokenTermsListParametersSchema['~standard'] },
  response: { '~standard': SpokenTermsListSchema['~standard'] },
})

export const deleteV3SpokenTermsSpokenTermsIdTermListsHandler = defineHandler({
  param: { '~standard': type({ spoken_terms_id: 'string' })['~standard'] },
  query: { '~standard': type({ lang: 'string' })['~standard'] },
})

export const getV3LanguagesResourcesHandler = defineHandler({
  response: {
    '~standard': type(
      type({
        name: type(
          "'translate_text' | 'translate_document' | 'glossary' | 'voice' | 'write' | 'style_rules' | 'translation_memory'",
        ).describe('The resource identifier.'),
        features: type(
          type({
            name: type(
              "'formality' | 'style_rules' | 'tag_handling' | 'glossary' | 'writing_style' | 'tone' | 'auto_detection' | 'transcription' | 'translated_speech' | 'spoken_terms' | 'translation_memory'",
            ).describe(
              'The feature identifier, corresponding to keys in the `features` object returned by `GET /v3/languages`.',
            ),
            'needs_source_support?': type('boolean').describe(
              'If `true`, the source language must support this feature for it to be available. Defaults to `false` if absent.',
            ),
            'needs_target_support?': type('boolean').describe(
              'If `true`, the target language must support this feature for it to be available. Defaults to `false` if absent.',
            ),
          }),
        )
          .array()
          .describe(
            'Features supported by this resource. Each feature indicates which languages\nmust support it for the feature to be available — source, target, or both.',
          ),
      }),
    ).array()['~standard'],
  },
})

export const getV3LanguagesHandler = defineHandler({
  query: {
    '~standard': type({
      resource:
        "'translate_text' | 'translate_document' | 'glossary' | 'voice' | 'write' | 'style_rules' | 'translation_memory'",
      'include?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'beta' | 'external'").array(),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type(
      type({
        lang: type('string').describe('The language code (BCP 47).'),
        name: type('string').describe('Name of the language in English.'),
        usable_as_source: type('boolean').describe(
          'Whether this language can be used as a source language with the specified resource.',
        ),
        usable_as_target: type('boolean').describe(
          'Whether this language can be used as a target language with the specified resource.',
        ),
        status: type("'stable' | 'beta' | 'early_access'").describe(
          'Availability status of this language.',
        ),
        features: type({
          '[string]': type({
            status: type("'stable' | 'beta' | 'early_access'").describe(
              'Availability status of this feature for this language.',
            ),
          }),
        }).describe(
          'Features supported for this language with the specified resource. Always present;\nempty object if no optional features are supported. Each key is a feature name;\nthe value is an object with at least a `status` field. Consult `GET /v3/languages/resources`\nto determine whether a feature must be present on the source language, target language,\nor both for a given resource.',
        ),
      }),
    ).array()['~standard'],
  },
})

export const getV3TranslationMemoriesHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'translation_memories?': type(TranslationMemorySchema).array(),
      'total_count?': type('number.integer').describe(
        'The total number of translation memories available.',
      ),
    })['~standard'],
  },
})

export const postV3TranslationMemoriesImportHandler = defineHandler({
  json: {
    '~standard': type({
      source_file: type({
        file_name: type('string')
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe(
            'The name of the TMX file you intend to upload, including its extension. At most 100\ncharacters.',
          ),
        'content_type?': type('string')
          .narrow((data, ctx) => [...data].length <= 127 || ctx.mustBe('at most 127 characters'))
          .describe(
            'The MIME type of the file. Defaults to `application/xml`, which is correct for TMX.\nTMX is currently the only supported import format. At most 127 characters.',
          ),
        content_length: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .describe(
            'The size of the file in bytes. Must be greater than 0 and at most 1 GB. An oversize\nvalue is rejected with `400 Bad Request`.',
          ),
      }),
      'parameters?': type({
        'display_name?': type('string').describe(
          'The name to give the new translation memory. If you omit this, the translation memory\nis created without a name.',
        ),
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      job_id: type('string.uuid').describe(
        "The identifier of the import job. Use it to poll the job's status.",
      ),
      upload_url: type('string.url').describe(
        'A signed URL to `PUT` the TMX file to. Do not send your `Authorization` header with the\nupload request.',
      ),
      expires_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'The time the `upload_url` stops accepting uploads, in the ISO 8601-1:2019 format. After\nthis time, create a new import job.',
      ),
    })['~standard'],
  },
})

export const getV3TranslationMemoriesJobsJobIdHandler = defineHandler({
  param: { '~standard': type({ job_id: 'string.uuid' })['~standard'] },
  response: { '~standard': TranslationMemoryJobSchema['~standard'] },
})

export const getV3TranslationMemoriesTranslationMemoryIdHandler = defineHandler({
  param: { '~standard': type({ translation_memory_id: TranslationMemoryIdSchema })['~standard'] },
  response: { '~standard': TranslationMemorySchema['~standard'] },
})

export const deleteV3TranslationMemoriesTranslationMemoryIdHandler = defineHandler({
  param: { '~standard': type({ translation_memory_id: TranslationMemoryIdSchema })['~standard'] },
})

export const getV3TranslationMemoriesTranslationMemoryIdSegmentsHandler = defineHandler({
  param: { '~standard': type({ translation_memory_id: TranslationMemoryIdSchema })['~standard'] },
  query: {
    '~standard': type({
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'page_cursor?': 'string',
      'filter_text?': type('string').narrow(
        (data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'),
      ),
      'filter_case_sensitive?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
  response: {
    '~standard': type({
      segments: type(TranslationMemorySegmentSchema).array().describe('The segments on this page.'),
      segment_count: type('number.integer').describe(
        'The total number of segments in the translation memory. This is not reduced by\n`filter_text`, so a filtered request still reports the full count. Do not use it to\npredict how many results a filtered query returns.',
      ),
      'next_page_cursor?': type('string').describe(
        'The cursor to pass as `page_cursor` to retrieve the next page. Absent on the last page.',
      ),
    })['~standard'],
  },
})

export const postV3TranslationMemoriesTranslationMemoryIdExportHandler = defineHandler({
  param: { '~standard': type({ translation_memory_id: TranslationMemoryIdSchema })['~standard'] },
  response: { '~standard': CreateTranslationMemoryExportSchema['~standard'] },
})

export const getV3StyleProfilesHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'style_profiles?': type(StyleProfileSchema).array(),
      'total_count?': type('number.integer').describe(
        'The total number of style profiles available to the account.',
      ),
    })['~standard'],
  },
})

export const postV3StyleProfilesHandler = defineHandler({
  json: {
    '~standard': type({
      name: type('string').describe(
        'Name for the style profile. At most 255 characters. An empty name is rejected with\n`400 Bad Request`.',
      ),
      'description?': type('string').describe(
        'Free-text description of the style profile. At most 1000 characters. Omit it to create\nthe style profile without a description.',
      ),
      'industry?': type('string').describe(
        'The industry the style profile is written for. At most 255 characters. Omit it to create\nthe style profile without an industry.',
      ),
      'glossary_ids?': type('string.uuid[]').describe(
        'The IDs of the glossaries to link, highest priority first. The order only takes effect\nwith `glossary_priority_order_enabled`. Defaults to an empty list.',
      ),
      'style_rule_ids?': type('string.uuid[]').describe(
        'The IDs of the style rule lists to link. At most one style rule list per target\nlanguage. Defaults to an empty list.',
      ),
      'translation_memory_ids?': type('string.uuid[]').describe(
        'The IDs of the translation memories to link. At most one translation memory per source\nlanguage. Defaults to an empty list.',
      ),
      'glossary_priority_order_enabled?': type('boolean').describe(
        'Whether the order of `glossary_ids` sets priority: when two linked glossaries define the\nsame source term, the one listed first wins. When `false`, the order has no effect.\nDefaults to `false`.',
      ),
    })['~standard'],
  },
  response: { '~standard': StyleProfileSchema['~standard'] },
})

export const getV3StyleProfilesStyleProfileIdHandler = defineHandler({
  param: { '~standard': type({ style_profile_id: StyleProfileIdSchema })['~standard'] },
  response: { '~standard': StyleProfileSchema['~standard'] },
})

export const deleteV3StyleProfilesStyleProfileIdHandler = defineHandler({
  param: { '~standard': type({ style_profile_id: StyleProfileIdSchema })['~standard'] },
})

export const patchV3StyleProfilesStyleProfileIdHandler = defineHandler({
  param: { '~standard': type({ style_profile_id: StyleProfileIdSchema })['~standard'] },
  json: {
    '~standard': type({
      'name?': type('string').describe(
        'A new name for the style profile. At most 255 characters. An empty string is rejected\nwith `400 Bad Request`.',
      ),
      'description?': type('string').describe(
        'A new description for the style profile. At most 1000 characters. Send an empty string\nto clear it.',
      ),
      'industry?': type('string').describe(
        'A new industry for the style profile. At most 255 characters. Send an empty string to\nclear it.',
      ),
      'glossary_ids?': type('string.uuid[]').describe(
        'The IDs of the glossaries to link, highest priority first. The order only takes effect\nwith `glossary_priority_order_enabled`. Replaces the linked glossaries in full. Send an\nempty list to unlink all of them.',
      ),
      'style_rule_ids?': type('string.uuid[]').describe(
        'The IDs of the style rule lists to link. At most one style rule list per target\nlanguage. Replaces the linked style rule lists in full. Send an empty list to unlink\nall of them.',
      ),
      'translation_memory_ids?': type('string.uuid[]').describe(
        'The IDs of the translation memories to link. At most one translation memory per source\nlanguage. Replaces the linked translation memories in full. Send an empty list to\nunlink all of them.',
      ),
      'glossary_priority_order_enabled?': type('boolean').describe(
        'Whether the order of `glossary_ids` sets priority: when two linked glossaries define the\nsame source term, the one listed first wins. When `false`, the order has no effect.',
      ),
    })['~standard'],
  },
  response: { '~standard': StyleProfileSchema['~standard'] },
})

export const getV3StyleRulesHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 25'),
      'detailed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ 'style_rules?': type(StyleRuleListSchema).array() })['~standard'],
  },
})

export const postV3StyleRulesHandler = defineHandler({
  json: {
    '~standard': type({
      name: StyleRuleNameSchema,
      language: StyleRuleLanguageSchema,
      'configured_rules?': ConfiguredRulesSchema,
      'custom_instructions?': type(
        type(
          type({
            label: type('string').describe('Label for the custom instruction'),
            prompt: type('string')
              .narrow(
                (data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'),
              )
              .describe('Instruction text'),
            'source_language?': type('string').describe('Optional source language code'),
          }),
        ).array(),
      )
        .and(type('unknown[] <= 200'))
        .describe('Array of custom instruction objects'),
    })['~standard'],
  },
  response: { '~standard': StyleRuleListSchema['~standard'] },
})

export const getV3StyleRulesStyleIdHandler = defineHandler({
  param: { '~standard': type({ style_id: 'string' })['~standard'] },
  response: { '~standard': StyleRuleListSchema['~standard'] },
})

export const deleteV3StyleRulesStyleIdHandler = defineHandler({
  param: { '~standard': type({ style_id: 'string' })['~standard'] },
})

export const patchV3StyleRulesStyleIdHandler = defineHandler({
  param: { '~standard': type({ style_id: 'string' })['~standard'] },
  json: { '~standard': type({ 'name?': StyleRuleNameSchema })['~standard'] },
  response: { '~standard': StyleRuleListSchema['~standard'] },
})

export const putV3StyleRulesStyleIdConfiguredRulesHandler = defineHandler({
  param: { '~standard': type({ style_id: 'string' })['~standard'] },
  json: { '~standard': ConfiguredRulesSchema['~standard'] },
  response: { '~standard': StyleRuleListSchema['~standard'] },
})

export const postV3StyleRulesStyleIdCustomInstructionsHandler = defineHandler({
  param: { '~standard': type({ style_id: 'string' })['~standard'] },
  json: {
    '~standard': type({
      label: type('string')
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe('Label for the custom instruction'),
      prompt: type('string')
        .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
        .describe('Instruction text'),
      'source_language?': type('string').describe('Optional source language code'),
    })['~standard'],
  },
  response: { '~standard': CustomInstructionSchema['~standard'] },
})

export const getV3StyleRulesStyleIdCustomInstructionsInstructionIdHandler = defineHandler({
  param: { '~standard': type({ style_id: 'string', instruction_id: 'string' })['~standard'] },
  response: { '~standard': CustomInstructionSchema['~standard'] },
})

export const putV3StyleRulesStyleIdCustomInstructionsInstructionIdHandler = defineHandler({
  param: { '~standard': type({ style_id: 'string', instruction_id: 'string' })['~standard'] },
  json: {
    '~standard': type({
      label: type('string')
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe('Updated label for the custom instruction'),
      prompt: type('string')
        .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
        .describe('Updated instruction text'),
      'source_language?': type('string').describe('Optional source language code'),
    })['~standard'],
  },
  response: { '~standard': CustomInstructionSchema['~standard'] },
})

export const deleteV3StyleRulesStyleIdCustomInstructionsInstructionIdHandler = defineHandler({
  param: { '~standard': type({ style_id: 'string', instruction_id: 'string' })['~standard'] },
})

export const getV3VoiceRealtimeHandler = defineHandler({
  query: { '~standard': type({ token: 'string' })['~standard'] },
  response: { '~standard': VoiceStreamingResponseSchema['~standard'] },
})

export const postV3VoiceRealtimeHandler = defineHandler({
  header: {
    '~standard': type({
      'x-deepl-reporting-tag?': type('string').narrow(
        (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'message_format?': VoiceMessageFormatSchema,
      source_media_content_type: VoiceSourceMediaContentTypeSchema,
      'source_language?': VoiceSourceLanguageSchema,
      'source_language_mode?': VoiceSourceLanguageModeSchema,
      'target_languages?': VoiceTargetLanguagesSchema,
      'target_media_languages?': VoiceTargetMediaLanguagesSchema,
      'target_media_content_type?': VoiceTargetMediaContentTypeSchema,
      'target_media_voice?': VoiceTargetMediaVoiceSchema,
      'spoken_terms_id?': SpokenTermsIdSchema,
      'glossary_id?': type('string').describe(
        'Specify the glossary to use for the target transcripts (translations). For new integrations we\nrecommend the more general `glossary_ids`.\n\nCannot be used together with `glossary_ids`.',
      ),
      'glossary_ids?': type('string[]').describe(
        "Specify the glossaries to use for the target transcripts (translations), as an array of\nglossary IDs ordered by priority (highest first). Each glossary's matching terms are applied to\nthe translation; where entries conflict, the higher-priority glossary wins. Unknown glossary IDs\nare ignored.\n\nIn realtime Voice, glossary terms are matched against the streaming source transcription,\nwhich affects how and when terms are applied. See\n[Glossaries in realtime Voice](/docs/voice/overview#glossaries-in-realtime-voice).\n\nCannot be used together with `glossary_id`. Requests that exceed the\n[session limit](/docs/voice/voice-api-requirements#session-limits), contain duplicates, or\ncombine `glossary_ids` with `glossary_id` are rejected with a `400 Bad Request` before a\nsession is created.",
      ),
      'formality?': VoiceFormalitySchema,
    })['~standard'],
  },
  response: { '~standard': VoiceStreamingResponseSchema['~standard'] },
})

export const postV1JobsVoiceTranslateHandler = defineHandler({
  query: {
    '~standard': type({
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to("'signed_url'[]"),
    })['~standard'],
  },
  json: { '~standard': VoiceTranslateCreateJobRequestSchema['~standard'] },
  response: { '~standard': VoiceTranslateCreateJobResponseSchema['~standard'] },
})

export const getV1JobsVoiceTranslateJobIdHandler = defineHandler({
  param: { '~standard': type({ job_id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to("'signed_url'[]"),
    })['~standard'],
  },
  response: { '~standard': VoiceTranslateJobStatusResponseSchema['~standard'] },
})

export const getV1QualityEvaluationsJobIdHandler = defineHandler({
  param: { '~standard': type({ job_id: 'string' })['~standard'] },
  response: {
    '~standard': type(type(QualityEvaluationDoneSchema).or(QualityEvaluationFailedSchema)).or(
      QualityEvaluationProcessingSchema,
    )['~standard'],
  },
})
